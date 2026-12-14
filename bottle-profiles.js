// Transcribed from the verified seven-page Fragrance Wardrobe Visual Guide.
const bottleProfiles = [
  {
    "brand": "Afnan",
    "accords": [
      "Fruity",
      "Mossy",
      "Woody",
      "Earthy",
      "Citrus"
    ],
    "notes": [
      [
        "Black Currant",
        "Bergamot",
        "Apple"
      ],
      [
        "Oakmoss",
        "Patchouli",
        "Lavender"
      ],
      [
        "Ambergris",
        "Musk",
        "Saffron"
      ]
    ]
  },
  {
    "brand": "Nishane",
    "accords": [
      "Woody",
      "Citrus",
      "Mossy",
      "Earthy",
      "Fruity"
    ],
    "notes": [
      [
        "Pineapple",
        "Grapefruit",
        "Bergamot"
      ],
      [
        "Cedar",
        "Patchouli",
        "Jasmine"
      ],
      [
        "Oakmoss",
        "Woody Notes"
      ]
    ]
  },
  {
    "brand": "Nishane",
    "accords": [
      "Citrus",
      "Fresh Spicy",
      "Aromatic",
      "Sweet",
      "Fruity"
    ],
    "notes": [
      [
        "Bergamot",
        "Orange",
        "Mandarin Orange",
        "Litsea Cubeba"
      ],
      [
        "Oolong Tea",
        "Nutmeg"
      ],
      [
        "Fig",
        "Musk"
      ]
    ]
  },
  {
    "brand": "Hermès",
    "accords": [
      "Citrus",
      "Aromatic",
      "Fresh Spicy",
      "Woody",
      "Earthy"
    ],
    "notes": [
      [
        "Bergamot",
        "Grapefruit",
        "Lemon"
      ],
      [
        "Sichuan Pepper",
        "Geranium"
      ],
      [
        "Vetiver",
        "Olibanum",
        "Patchouli",
        "Amberwood"
      ]
    ]
  },
  {
    "brand": "Hermès",
    "accords": [
      "Citrus",
      "Woody",
      "Fresh Spicy",
      "Aromatic",
      "Mineral"
    ],
    "notes": [
      [
        "Citron"
      ],
      [
        "Juniper Berries",
        "Timur"
      ],
      [
        "Mineral Notes",
        "Woody Notes"
      ]
    ]
  },
  {
    "brand": "Chanel",
    "accords": [
      "Woody",
      "Amber",
      "Powdery",
      "Musky",
      "Balsamic"
    ],
    "notes": [
      [
        "Amber",
        "Woody Notes",
        "Labdanum",
        "Sandalwood"
      ]
    ]
  },
  {
    "brand": "Dior",
    "accords": [
      "Fresh Spicy",
      "Citrus",
      "Amber",
      "Lavender",
      "Musky"
    ],
    "notes": [
      [
        "Bergamot"
      ],
      [
        "Sichuan Pepper",
        "Lavender",
        "Star Anise",
        "Nutmeg"
      ],
      [
        "Ambroxan",
        "Vanilla"
      ]
    ]
  },
  {
    "brand": "Dior",
    "accords": [
      "Warm Spicy",
      "Fresh Spicy",
      "Woody",
      "Aromatic",
      "Lavender"
    ],
    "notes": [
      [
        "Nutmeg",
        "Cinnamon",
        "Cardamom",
        "Grapefruit"
      ],
      [
        "Lavender"
      ],
      [
        "Licorice",
        "Sandalwood",
        "Amber",
        "Patchouli",
        "Haitian Vetiver"
      ]
    ]
  },
  {
    "brand": "Burberry",
    "accords": [
      "Fresh Spicy",
      "Ozonic",
      "Musky",
      "Aquatic",
      "Woody"
    ],
    "notes": [
      [
        "Violet Leaf",
        "Artemisia",
        "Mandarin Orange"
      ],
      [
        "White Pepper",
        "Cedar",
        "Nutmeg"
      ],
      [
        "White Musk",
        "Tonka Bean",
        "Vetiver"
      ]
    ]
  },
  {
    "brand": "Yves Saint Laurent",
    "accords": [
      "Aromatic",
      "Warm Spicy",
      "Lavender",
      "Woody",
      "Fresh Spicy"
    ],
    "notes": [
      [
        "Cardamom"
      ],
      [
        "Lavender",
        "Virginia Cedar",
        "Bergamot"
      ],
      [
        "Vetiver",
        "Caraway"
      ]
    ]
  },
  {
    "brand": "Bvlgari",
    "accords": [
      "Citrus",
      "White Floral",
      "Woody",
      "Fresh Spicy",
      "Amber"
    ],
    "notes": [
      [
        "Neroli",
        "Bergamot"
      ],
      [
        "Orange Blossom",
        "Virginia Cedar",
        "Cypriol Oil or Nagarmotha"
      ],
      [
        "Woody Notes",
        "White Musk",
        "Ambergris",
        "Amber",
        "Leather"
      ]
    ]
  },
  {
    "brand": "Rasasi",
    "accords": [
      "Woody",
      "Citrus",
      "Mossy",
      "Earthy",
      "Fresh Spicy"
    ],
    "notes": [
      [
        "Bergamot",
        "Pineapple",
        "Grapefruit"
      ],
      [
        "Patchouli",
        "Cedarwood",
        "Jasmine"
      ],
      [
        "Oakmoss",
        "Woody Notes",
        "Amber"
      ]
    ]
  },
  {
    "brand": "Lattafa",
    "accords": [
      "Sweet",
      "Warm Spicy",
      "Vanilla",
      "Amber",
      "Cinnamon"
    ],
    "notes": [
      [
        "Cinnamon",
        "Nutmeg",
        "Bergamot"
      ],
      [
        "Dates",
        "Praline",
        "Tuberose",
        "Mahonial"
      ],
      [
        "Vanilla",
        "Tonka Bean",
        "Amberwood",
        "Myrrh",
        "Benzoin",
        "Akigalawood"
      ]
    ]
  },
  {
    "brand": "Mercedes-Benz",
    "accords": [
      "Amber",
      "Vanilla",
      "Balsamic",
      "Warm Spicy",
      "Woody"
    ],
    "notes": [
      [
        "Bergamot"
      ],
      [
        "Incense",
        "Jasmine"
      ],
      [
        "Vanilla",
        "Benzoin",
        "Woodsy Notes",
        "Ambroxan"
      ]
    ]
  },
  {
    "brand": "Armaf",
    "accords": [
      "Woody",
      "Amber",
      "Warm Spicy",
      "Metallic",
      "White Floral"
    ],
    "notes": [
      [
        "Saffron",
        "Jasmine"
      ],
      [
        "Amberwood",
        "Ambergris"
      ],
      [
        "Fir Resin",
        "Cedar"
      ]
    ]
  },
  {
    "brand": "Lattafa",
    "accords": [
      "Rose",
      "Oud",
      "Amber",
      "Soft Spicy",
      "Floral"
    ],
    "notes": [
      [
        "Pink Pepper",
        "Bergamot"
      ],
      [
        "Turkish Rose",
        "Bulgarian Rose",
        "Jasmine"
      ],
      [
        "Agarwood (Oud)",
        "Amber",
        "Vanilla"
      ]
    ]
  },
  {
    "brand": "Lattafa",
    "accords": [
      "Oud",
      "Warm Spicy",
      "Fresh Spicy",
      "Patchouli",
      "Metallic"
    ],
    "notes": [
      [
        "Saffron",
        "Nutmeg",
        "Lavender"
      ],
      [
        "Agarwood (Oud)",
        "Patchouli"
      ],
      [
        "Agarwood (Oud)",
        "Patchouli",
        "Musk"
      ]
    ]
  },
  {
    "brand": "Jean Paul Gaultier",
    "accords": [
      "Green",
      "Coconut",
      "Sweet",
      "Vanilla",
      "Woody"
    ],
    "notes": [
      [
        "Green Notes",
        "Watery Notes",
        "Mint",
        "Ginger"
      ],
      [
        "Coconut",
        "Fig",
        "Salt"
      ],
      [
        "Tonka Bean",
        "Sandalwood"
      ]
    ]
  },
  {
    "brand": "Mancera",
    "accords": [
      "Citrus",
      "Marine",
      "Aromatic",
      "Salty",
      "White Floral"
    ],
    "notes": [
      [
        "Lemon",
        "Orange",
        "Tangerine",
        "Ginger",
        "Pepper"
      ],
      [
        "Sea Notes",
        "Tiare Flower",
        "Pine Tree",
        "Mimosa",
        "Vetiver"
      ],
      [
        "Sea Salt",
        "White Musk",
        "Amber"
      ]
    ]
  },
  {
    "brand": "Hermès",
    "accords": [
      "Green",
      "Fruity",
      "Sweet",
      "Aquatic",
      "Fresh"
    ],
    "notes": [
      [
        "Herbal Notes"
      ],
      [
        "Pear"
      ],
      [
        "Physcool®"
      ]
    ]
  },
  {
    "brand": "Giorgio Armani",
    "accords": [
      "Iris",
      "Aromatic",
      "Powdery",
      "Woody",
      "Citrus"
    ],
    "notes": [
      [
        "Bergamot",
        "Bergamot Leaf"
      ],
      [
        "Iris",
        "Aldehydes",
        "Clary Sage",
        "Orris"
      ],
      [
        "Tonka Bean",
        "Cedar"
      ]
    ]
  },
  {
    "brand": "Tom Ford",
    "accords": [
      "Marine",
      "Aromatic",
      "Salty",
      "Aquatic",
      "Oud"
    ],
    "notes": [
      [
        "Sea Notes",
        "Salt",
        "Agarwood (Oud)",
        "Seagrass",
        "Balsam Fir",
        "Musk",
        "Amber",
        "Styrax",
        "Pink Pepper"
      ]
    ]
  },
  {
    "brand": "French Avenue",
    "accords": [
      "Vanilla",
      "Amber",
      "Citrus",
      "White Floral",
      "Sweet"
    ],
    "notes": [
      [
        "Cardamom",
        "Lavender",
        "Citrus"
      ],
      [
        "Orange Blossom",
        "Guaiac Wood",
        "Rose"
      ],
      [
        "Vanilla",
        "Tonka",
        "Amber",
        "Oak Moss"
      ]
    ]
  },
  {
    "brand": "Maison Margiela",
    "accords": [
      "Aromatic",
      "Fresh Spicy",
      "Green",
      "Citrus",
      "Patchouli"
    ],
    "notes": [
      [
        "Tomato Leaf",
        "Green Mandarin"
      ],
      [
        "Geranium"
      ],
      [
        "Patchouli"
      ]
    ]
  },
  {
    "brand": "Azzaro",
    "accords": [
      "Warm Spicy",
      "Sweet",
      "Amber",
      "Woody",
      "Caramel"
    ],
    "notes": [
      [
        "Cardamom"
      ],
      [
        "Toffee"
      ],
      [
        "Amberwood"
      ]
    ]
  },
  {
    "brand": "Xerjoff",
    "accords": [
      "White Floral",
      "Citrus",
      "Woody",
      "Tuberose",
      "Fresh Spicy"
    ],
    "notes": [
      [
        "Bergamot",
        "Rose",
        "Nutmeg",
        "Cardamom"
      ],
      [
        "Tuberose",
        "Neroli",
        "Jasmine",
        "Ylang-Ylang"
      ],
      [
        "Musk",
        "Cashmere Wood",
        "Amber",
        "Patchouli",
        "Cedarwood"
      ]
    ]
  },
  {
    "brand": "Givenchy",
    "accords": [
      "Woody",
      "Powdery",
      "Aromatic",
      "Coffee",
      "Vanilla"
    ],
    "notes": [
      [
        "Nutmeg",
        "Peppermint",
        "Clary Sage"
      ],
      [
        "Coffee",
        "Orris Root",
        "Madagascar Vetiver",
        "Haitian Vetiver",
        "Vetiver",
        "French Narcissus"
      ],
      [
        "Madagascar Vanilla",
        "Australian Sandalwood",
        "Himalayan Cedar"
      ]
    ]
  },
  {
    "brand": "Moschino",
    "accords": [
      "Rose",
      "Floral",
      "Woody",
      "Musky",
      "Soft Spicy"
    ],
    "notes": [
      [
        "Pink Pepper",
        "Pear",
        "Indonesian Nutmeg",
        "Elemi",
        "Bergamot"
      ],
      [
        "Rose",
        "Clove",
        "Magnolia",
        "Flax"
      ],
      [
        "Haitian Vetiver",
        "Cashmeran",
        "Sandalwood",
        "Amber",
        "Sylkolide"
      ]
    ]
  }
];

// The atlas is ordered left to right, then top to bottom.
const noteArt = [
  'Bergamot','Lemon','Orange','Grapefruit','Pineapple',
  'Lavender','Rose','Jasmine','Orange Blossom','Iris',
  'Cardamom','Cinnamon','Nutmeg','Pink Pepper','Ginger',
  'Vanilla','Tonka Bean','Vetiver','Oakmoss','Patchouli',
  'Cedar','Agarwood (Oud)','Amber','Oolong Tea','Generic',
  'Apple','Black Currant','Fig','Pear','Coconut',
  'Mandarin Orange','Green Mandarin','Citron','Dates','Praline',
  'Tuberose','Ylang-Ylang','Magnolia','Mimosa','French Narcissus',
  'Clary Sage','Geranium','Mint','Tomato Leaf','Violet Leaf',
  'Juniper Berries','Pine Tree','Sea Salt','Seagrass','Coffee',
  'Saffron','Star Anise','Clove','Caraway','White Pepper',
  'Pepper','Sichuan Pepper','Licorice','Litsea Cubeba','Artemisia',
  'Sandalwood','Guaiac Wood','Olibanum','Myrrh','Benzoin',
  'Labdanum','Elemi','Fir Resin','Incense','Tiare Flower',
  'Orris','Salt','Leather','Toffee','Flax'
];
const noteAliases = {
  'Turkish Rose':'Rose','Bulgarian Rose':'Rose','Indonesian Nutmeg':'Nutmeg',
  'Madagascar Vanilla':'Vanilla','Tonka':'Tonka Bean','Haitian Vetiver':'Vetiver',
  'Madagascar Vetiver':'Vetiver','Oak Moss':'Oakmoss','Cedarwood':'Cedar',
  'Virginia Cedar':'Cedar','Himalayan Cedar':'Cedar','Neroli':'Orange Blossom',
  'Peppermint':'Mint','Tangerine':'Mandarin Orange','Orris Root':'Orris',
  'Australian Sandalwood':'Sandalwood','Timur':'Sichuan Pepper'
};
function noteArtIndex(note) {
  const index = noteArt.indexOf(noteAliases[note] || note);
  return index < 0 ? noteArt.indexOf('Generic') : index;
}
const accordColors = {
  Fruity:'#99476a', Mossy:'#526c32', Woody:'#886041', Earthy:'#785a48',
  Citrus:'#8e7227', 'Fresh Spicy':'#596f36', Aromatic:'#38745d', Sweet:'#9d526e',
  Mineral:'#536e80', Amber:'#9b582f', Powdery:'#795d88', Musky:'#766378',
  Balsamic:'#78533c', Lavender:'#73549e', 'Warm Spicy':'#a34d37', Ozonic:'#3a7187',
  Aquatic:'#327b87', 'White Floral':'#7f7856', Vanilla:'#8b7044', Cinnamon:'#914e39',
  Metallic:'#5b697a', Rose:'#a14063', Oud:'#79504f', 'Soft Spicy':'#896249',
  Floral:'#935587', Patchouli:'#65693b', Green:'#40784a', Coconut:'#82704d',
  Marine:'#346c90', Salty:'#5a778a', Fresh:'#397b68', Iris:'#65558e',
  Caramel:'#986034', Tuberose:'#827554', Coffee:'#785345'
};
function openBottleProfile(number, trigger) {
  const b = bottle(number);
  const profile = bottleProfiles[number - 1];
  if (!profile) return;
  const back = $('#bottleBack');
  const panel = $('#bottleProfile');
  const headings = profile.notes.length === 1 ? ['Fragrance notes'] : ['Top notes','Heart notes','Base notes'];
  const noteSections = profile.notes.map((notes, group) => {
    const tiles = notes.map(note => {
      const index = noteArtIndex(note);
      return `<li><span aria-hidden="true" class="note-profile-art" style="--note-sheet:url('note-atlas-${Math.floor(index/25)+1}.webp');--note-x:${(index%5)*25}%;--note-y:${Math.floor((index%25)/5)*25}%"></span>${esc(note)}</li>`;
    }).join('');
    return `<section class="profile-section"><h3>${headings[group]}</h3><ul class="note-profile-grid">${tiles}</ul></section>`;
  }).join('');
  const accords = profile.accords.map((accord, rank) =>
    `<li style="--rank-width:${100-rank*8}%;--accord-color:${accordColors[accord] || '#665d47'}">${esc(accord)}</li>`).join('');
  panel.innerHTML = `<header class="profile-head"><img src="${esc(bottleImage(b))}" alt=""><div><p>${esc(profile.brand)}</p><h2 id="profileName">${esc(b.display)}</h2><p>${esc(b.flanker)} · ${esc(b.lifecycle)}</p></div><button class="iconbtn" id="closeBottleProfile" aria-label="Close bottle profile">×</button></header>
    <section class="profile-section"><h3>Accord profile</h3><ol class="accord-list">${accords}</ol><p class="profile-source">Bars show relative order from the verified wardrobe guide.</p></section>${accordSpiderMap([number])}${noteSections}`;
  const close = () => {
    back.classList.remove('open');
    document.removeEventListener('keydown', onKey);
    trigger.focus();
  };
  const onKey = event => { if (event.key === 'Escape') close();
    if (event.key === 'Tab') { const keys=panel.querySelectorAll('button,summary');
      const first=keys[0],last=keys[keys.length-1];
      if(event.target===(event.shiftKey?first:last)){
        event.preventDefault();(event.shiftKey?last:first).focus();
      } } };
  back.onclick = event => { if (event.target === back) close(); };
  $('#closeBottleProfile').onclick = close;
  document.addEventListener('keydown', onKey);
  back.classList.add('open');
  panel.scrollTop = 0;
  $('#closeBottleProfile').focus();
}

// Visual estimates only. No dependency on ratings, quality scores or selection weights.
const webAxes = [
 ['Citrus','Citrus',/\b(citrus|bergamot|grapefruit|lemon|lime|citron|orange|mandarin|neroli)\b/i],
 ['Marine','Aquatic / Mineral',/\b(marine|aquatic|mineral|metallic|ozonic|saline|salt|salty|brine|sea|stone|oceanic)\b/i],
 ['Green','Green / Aromatic',/\b(green|fresh|aromatic|herbs?|herbal|tea|oolong|mossy|moss|grass|leaf|leafy|tomato|juniper|mint)\b/i],
 ['Fruit','Fruity',/\b(fruits?|fruity|pear|apple|pineapple|coconut|berries|berry|currant|peach|mango|plum|fig|dates)\b/i],
 ['Floral','Floral',/\b(florals?|flower|rose|rosy|jasmine|iris|orris|violet|lavender|tuberose|geranium|blossom|ylang)\b/i],
 ['Sweet','Sweet / Gourmand',/\b(sweet|sweetness|vanilla|caramel|coffee|toffee|praline|gourmand|tonka|syrup|chocolate|cocoa)\b/i],
 ['Spice','Warm / Spicy',/\b(spice|spices|spiced|spicy|pepper|peppery|peppercorn|cardamom|cinnamon|nutmeg|saffron|clove|ginger|anise)\b/i],
 ['Amber','Amber / Resin',/\b(amber|ambergris|amberwood|ambery|ambroxan|resin|resinous|incense|balsamic|balsam|labdanum|benzoin|myrrh)\b/i],
 ['Woods','Woody / Earthy',/\b(wood|woods|woody|oud|cedar|cedarwood|sandalwood|guaiac|timber|earth|earthy|patchouli|vetiver)\b/i],
 ['Musk','Musk / Clean',/\b(musk|musky|musks|powder|powdery|clean|cashmeran|sylkolide|soap|soapy)\b/i]
];
const webNames=['Overall','Opening','Heart','Drydown'];
const webColors=['#84bfff','#81dbb6','#eb9bc4','#bca7ff'];
const webRanks=bottleProfiles.map(b=>webAxes.map(([, ,re])=>{
 const i=b.accords.findIndex(x=>re.test(x.replace(/^Fresh Spicy$/i,'Spicy')));
 return i<0?0:10-2*i;
}));
function webModel(numbers,r,phase){
 const map=r&&parseSprayMap(r);
 const steps=r?(adjustedStepsForSeason(r,map)?.steps||map.steps):[];
 const doses=numbers.map(n=>steps.filter(s=>s.b?.n===n).reduce((sum,s)=>sum+s.qty,0));
 const equal=!!r&&(steps.some(s=>s.qty==null)||doses.some(q=>!(q>0)));
 const parts=numbers.map((n,j)=>{
  const b=bottleProfiles[n-1],rank=webRanks[n-1];
  const notes=b.notes.length===3 ? b.notes[phase-1]||[] : [];
  const values=rank.map((v,i)=>phase&&notes.length ? .55*v+(webAxes[i][2].test(notes.join(' '))?4.5:0):v);
  return {n,values,weight:r&&!equal?Math.sqrt(doses[j]):1,name:DB.wardrobe.find(b=>b.n===n).short};
 });
 const sum=parts.reduce((s,b)=>s+b.weight,0);
 const texts=r?[r.opening,r.heart,r.drydown]:[];
 const evidence=(phase?[texts[phase-1]]:texts).filter(t=>t&&!/^(none|n\/a|—)$/i.test(t));
 const values=webAxes.map(([, ,re],i)=>{
  const mix=parts.reduce((s,b)=>s+b.values[i]*b.weight,0)/sum;
  return evidence.length ? .65*mix+3.5*evidence.filter(t=>re.test(t)).length/evidence.length:mix;
 });
 return {values,parts,equal,evidence};
}
let webSerial=0;
function accordSpiderMap(numbers,r){
 if(!numbers.length)return '';
 const key=r?'f'+r.id:'b'+numbers[0];
 return '<div class="scentweb" data-web="'+esc(key)+'">'+webDraw(numbers,r,0,-1,[],false)+'</div>';
}
function webDraw(numbers,r,phase,axis,compare,expanded){
 const {values,parts,equal,evidence}=webModel(numbers,r,phase);
 const id='webFill'+(++webSerial);
 const xy=(i,v)=>[180+Math.sin(i*Math.PI/5)*v,144-Math.cos(i*Math.PI/5)*v].map(x=>x.toFixed(1));
 const poly=vs=>vs.map((v,i)=>xy(i,v*10.5).join(',')).join(' ');
 const buttons=webNames.map((s,i)=>'<button type="button" data-phase="'+i+'" aria-pressed="'+(i===phase)+'">'+s+'</button>').join('');
 const grid=[2,4,6,8,10].map(v=>'<polygon points="'+poly(values.map(()=>v))+'"/>').join('');
 const lines=values.map((_,i)=>'<path d="M180 144L'+xy(i,105).join(' ')+'"/>').join('');
 const labels=webAxes.map(([s,name],i)=>{
  const [x,y]=xy(i,128);
  return '<button type="button" data-axis="'+i+'" aria-label="'+name+' '+values[i].toFixed(1)+' of 10" aria-pressed="'+(axis===i)+'" style="left:'+x/3.6+'%;top:'+y/2.88+'%">'+s+'</button>';
 }).join('');
 const dots=values.map((v,i)=>{const [x,y]=xy(i,v*10.5);return v?'<circle cx="'+x+'" cy="'+y+'" r="'+(i===axis?4:2.5)+'" fill="#f5d591"/>':''}).join('');
 const overlays=parts.map((b,j)=>compare.includes(j)?'<polygon points="'+poly(b.values)+'" fill="none" stroke="'+webColors[j]+'" stroke-width="1.8" stroke-dasharray="'+(4+j*2)+' 3"/>':'').join('');
 let info='Tap a family to see its sources.';
 if(axis>=0){
  const [,name,re]=webAxes[axis],sources=parts.filter(b=>b.values[axis]>0).map(b=>esc(b.name));
  const terms=evidence.map(t=>t.match(re)?.[0]).filter(Boolean);
  info='<b>'+name+' · '+values[axis].toFixed(1)+'/10</b><br>'+[sources.join(' · '),terms.length?'Formula mentions '+[...new Set(terms)].map(esc).join(', '):''].filter(Boolean).join('<br>');
  if(!terms.length&&!sources.length)info+='No matching description';
 }
 const controls=parts.map((b,j)=>'<button type="button" data-layer="'+j+'" aria-pressed="'+compare.includes(j)+'" style="--layer:'+webColors[j]+'">'+esc(b.name)+'</button>').join('');
 return (r||bottleProfiles[numbers[0]-1].notes.length===3?'<div class="webtabs">'+buttons+'</div>':'')+'<div class="webplot"><svg aria-hidden="true" viewBox="0 0 360 288"><defs><radialGradient id="'+id+'"><stop stop-color="#e3af55" stop-opacity=".09"/><stop offset="1" stop-color="#ebbf74" stop-opacity=".42"/></radialGradient></defs><g fill="none" stroke="#41484e" stroke-width=".8">'+grid+lines+'</g><polygon points="'+poly(values)+'" stroke="#efc777" stroke-linejoin="round" stroke-width="2" fill="url(#'+id+')"/>'+overlays+dots+'</svg>'+labels+'</div><small>Estimated scent profile · 0–10</small><div aria-live="polite">'+info+'</div><details '+(expanded?'open':'')+'><summary>'+(r?'Compare bottles &amp; method':'How this works')+'</summary>'+(r?'<div class="weblayers">'+controls+'</div>Gold shows the combination. Select bottles for dashed overlays. '+(equal?'Incomplete dose information. Bottles have equal weight. ':'Bottle weights use the square root of spray quantities to moderate large doses. ')+(evidence.length?'Ranked bottle profiles contribute 65% and the share of selected phases mentioning each family contributes 35%. ':'No phase text available. Showing bottle estimates only. ')+'<p>'+esc(r.role_map||'')+'</p><p>'+esc(r.spray_map)+'</p>':'')+'The strongest matching accord sets each family’s rank. Phase views use 55% of that rank and 45% from matching notes. Placement, roles and potency have no numerical multipliers. This estimate does not affect recommendations.</details>';
}
document.addEventListener('click',event=>{
 const button=event.target.closest('.scentweb button');
 if(!button)return;
 const root=button.closest('.scentweb'),key=root.dataset.web;
 const r=key[0]==='f'?currentRecords.find(x=>x.id===key.slice(1)):null;
 if(!r&&key[0]==='f')return;
 const selected=k=>root.querySelector('[data-'+k+'][aria-pressed=true]')?.dataset[k];
 const phase=Number(button.dataset.phase??selected('phase')??0);
 const axis=Number(button.dataset.axis??selected('axis')??-1);
 const layers=[...root.querySelectorAll('[data-layer]')].filter(b=>(b===button)!==(b.getAttribute('aria-pressed')==='true')).map(b=>+b.dataset.layer);
 const k=Object.keys(button.dataset)[0];
 root.innerHTML=webDraw(r?r.bottles:[Number(key.slice(1))],r,phase,axis,layers,root.querySelector('details').open);
 root.querySelector('[data-'+k+'="'+button.dataset[k]+'"]').focus({preventScroll:true});
});
