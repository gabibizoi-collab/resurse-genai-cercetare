-- Filtru folosit o singură dată, la conversia docx -> Markdown.
-- Casetele (tabele cu o coloană) devin blocuri ::: caseta-...; trimiterile la pagină devin [](#ancora){.pag}.
local culori = {
  F1EAF8 = 'caseta-mov', FBFAFD = 'caseta-alba', F9ECE6 = 'caseta-piersica',
  E3F2F1 = 'caseta-verde', FFF3B0 = 'caseta-galbena', FAF8FC = 'caseta-alba', FFFFFF = 'caseta-alba'
}
local stiluri = { Prompt = 'prompt', Kicker = 'kicker', Caption = 'legenda', TocHead = 'cuprins-titlu' }

local function cell_blocks(rows, out)
  for _, row in ipairs(rows) do
    for _, cell in ipairs(row.cells) do
      for _, b in ipairs(cell.contents) do out:insert(b) end
    end
  end
end

function Table(t)
  if #t.colspecs ~= 1 then return nil end
  local blocks = pandoc.List()
  cell_blocks(t.head.rows, blocks)
  for _, body in ipairs(t.bodies) do cell_blocks(body.head, blocks); cell_blocks(body.body, blocks) end
  cell_blocks(t.foot.rows, blocks)
  local cls = 'caseta-alba'
  if #blocks > 0 then
    local s = pandoc.utils.stringify(blocks[1])
    local fill = s:match('^§§BOX:(%x+)§§')
    if fill then cls = culori[fill] or 'caseta-alba'; blocks:remove(1) end
  end
  return pandoc.Div(blocks, pandoc.Attr('', {cls}))
end

function Div(d)
  local cs = d.attributes['custom-style']
  if not cs then return nil end
  if stiluri[cs] then return pandoc.Div(d.content, pandoc.Attr('', {stiluri[cs]})) end
  return d.content
end

function Span(s)
  if s.attributes['custom-style'] then return s.content end
  return nil
end

function Link(l)
  l.content = l.content:walk({ Underline = function(u) return u.content end })
  return l
end

function Pandoc(doc)
  local map = {}
  doc.blocks = doc.blocks:walk({ Header = function(h)
    local s = pandoc.utils.stringify(h.content)
    local ids = s:match('§§ID:([%w_,]+)§§')
    if not ids then return nil end
    local names = {}
    for n in ids:gmatch('[^,]+') do table.insert(names, n) end
    map[h.identifier] = names[1]
    h.identifier = names[1]
    -- scoate marcajul
    h.content = h.content:walk({ Str = function(x)
      local c = x.text:gsub('§§ID:[%w_,]+§§', '')
      return pandoc.Str(c) end })
    while #h.content > 0 and (h.content[#h.content].t == 'Space' or (h.content[#h.content].t == 'Str' and h.content[#h.content].text == '')) do h.content:remove(#h.content) end
    for i = 2, #names do h.content:insert(pandoc.Span({}, pandoc.Attr(names[i]))) end
    return h end })
  doc.blocks = doc.blocks:walk({ Link = function(l)
    local id = l.target:match('^#(.+)$')
    if id and map[id] then l.target = '#' .. map[id] end
    return l end })
  return doc
end

function Str(s)
  local pre, bm, post = s.text:match('^(.-)§§PAGE:([%w_]+)§§(.*)$')
  if bm then
    local out = pandoc.List()
    if pre ~= '' then out:insert(pandoc.Str(pre)) end
    out:insert(pandoc.Link({}, '#' .. bm, '', pandoc.Attr('', {'pag'})))
    if post ~= '' then out:insert(pandoc.Str(post)) end
    return out
  end
end
