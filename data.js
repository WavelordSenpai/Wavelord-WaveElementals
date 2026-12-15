// Wave Elements data.js - EDIT THIS FILE to add/fix element info.
// Tuple: [number, symbol, name, group, period, atomicMass, meltC, boilC]
// melt/boil null = unknown / not simple. Temperatures are approx Celsius.
const RAW_ELEMENTS = [
[1,"H","Hydrogen",1,1,1.008,-259,-253],[2,"He","Helium",18,1,4.003,-272,-269],
[3,"Li","Lithium",1,2,6.94,181,1342],[4,"Be","Beryllium",2,2,9.012,1287,2469],[5,"B","Boron",13,2,10.81,2076,3927],[6,"C","Carbon",14,2,12.011,3550,4027],[7,"N","Nitrogen",15,2,14.007,-210,-196],[8,"O","Oxygen",16,2,15.999,-219,-183],[9,"F","Fluorine",17,2,18.998,-220,-188],[10,"Ne","Neon",18,2,20.180,-249,-246],
[11,"Na","Sodium",1,3,22.990,98,883],[12,"Mg","Magnesium",2,3,24.305,650,1090],[13,"Al","Aluminium",13,3,26.982,660,2519],[14,"Si","Silicon",14,3,28.085,1414,3265],[15,"P","Phosphorus",15,3,30.974,44,281],[16,"S","Sulfur",16,3,32.06,115,445],[17,"Cl","Chlorine",17,3,35.45,-102,-34],[18,"Ar","Argon",18,3,39.948,-189,-186],
[19,"K","Potassium",1,4,39.098,64,759],[20,"Ca","Calcium",2,4,40.078,842,1484],[21,"Sc","Scandium",3,4,44.956,1541,2836],[22,"Ti","Titanium",4,4,47.867,1668,3287],[23,"V","Vanadium",5,4,50.942,1910,3407],[24,"Cr","Chromium",6,4,51.996,1907,2671],[25,"Mn","Manganese",7,4,54.938,1246,2061],[26,"Fe","Iron",8,4,55.845,1538,2861],[27,"Co","Cobalt",9,4,58.933,1495,2927],[28,"Ni","Nickel",10,4,58.693,1455,2913],[29,"Cu","Copper",11,4,63.546,1085,2562],[30,"Zn","Zinc",12,4,65.38,420,907],[31,"Ga","Gallium",13,4,69.723,30,2204],[32,"Ge","Germanium",14,4,72.630,938,2833],[33,"As","Arsenic",15,4,74.922,817,614],[34,"Se","Selenium",16,4,78.971,221,685],[35,"Br","Bromine",17,4,79.904,-7,59],[36,"Kr","Krypton",18,4,83.798,-157,-153],
[37,"Rb","Rubidium",1,5,85.468,39,688],[38,"Sr","Strontium",2,5,87.62,777,1382],[39,"Y","Yttrium",3,5,88.906,1526,3345],[40,"Zr","Zirconium",4,5,91.224,1855,4409],[41,"Nb","Niobium",5,5,92.906,2477,4744],[42,"Mo","Molybdenum",6,5,95.95,2623,4639],[43,"Tc","Technetium",7,5,98,2157,4265],[44,"Ru","Ruthenium",8,5,101.07,2334,4150],[45,"Rh","Rhodium",9,5,102.91,1964,3695],[46,"Pd","Palladium",10,5,106.42,1555,2963],[47,"Ag","Silver",11,5,107.87,962,2162],[48,"Cd","Cadmium",12,5,112.41,321,767],[49,"In","Indium",13,5,114.82,157,2072],[50,"Sn","Tin",14,5,118.71,232,2602],[51,"Sb","Antimony",15,5,121.76,631,1587],[52,"Te","Tellurium",16,5,127.60,450,988],[53,"I","Iodine",17,5,126.90,114,184],[54,"Xe","Xenon",18,5,131.29,-112,-108],
[55,"Cs","Caesium",1,6,132.91,28,671],[56,"Ba","Barium",2,6,137.33,727,1897],[57,"La","Lanthanum",3,6,138.91,920,3464],[58,"Ce","Cerium",3,6,140.12,798,3443],[59,"Pr","Praseodymium",3,6,140.91,931,3520],[60,"Nd","Neodymium",3,6,144.24,1024,3074],[61,"Pm","Promethium",3,6,145,1042,3000],[62,"Sm","Samarium",3,6,150.36,1072,1794],[63,"Eu","Europium",3,6,151.96,822,1529],[64,"Gd","Gadolinium",3,6,157.25,1313,3273],[65,"Tb","Terbium",3,6,158.93,1356,3230],[66,"Dy","Dysprosium",3,6,162.50,1407,2567],[67,"Ho","Holmium",3,6,164.93,1474,2700],[68,"Er","Erbium",3,6,167.26,1529,2868],[69,"Tm","Thulium",3,6,168.93,1545,1950],[70,"Yb","Ytterbium",3,6,173.05,824,1196],[71,"Lu","Lutetium",3,6,174.97,1663,3402],[72,"Hf","Hafnium",4,6,178.49,2233,4603],[73,"Ta","Tantalum",5,6,180.95,3017,5458],[74,"W","Tungsten",6,6,183.84,3422,5555],[75,"Re","Rhenium",7,6,186.21,3186,5596],[76,"Os","Osmium",8,6,190.23,3033,5012],[77,"Ir","Iridium",9,6,192.22,2446,4428],[78,"Pt","Platinum",10,6,195.08,1768,3825],[79,"Au","Gold",11,6,196.97,1064,2856],[80,"Hg","Mercury",12,6,200.59,-39,357],[81,"Tl","Thallium",13,6,204.38,304,1473],[82,"Pb","Lead",14,6,207.2,328,1749],[83,"Bi","Bismuth",15,6,208.98,271,1564],[84,"Po","Polonium",16,6,209,254,962],[85,"At","Astatine",17,6,210,302,337],[86,"Rn","Radon",18,6,222,-71,-62],
[87,"Fr","Francium",1,7,223,27,677],[88,"Ra","Radium",2,7,226,700,1737],[89,"Ac","Actinium",3,7,227,1050,3200],[90,"Th","Thorium",3,7,232.04,1750,4788],[91,"Pa","Protactinium",3,7,231.04,1568,4027],[92,"U","Uranium",3,7,238.03,1132,4131],[93,"Np","Neptunium",3,7,237,639,4174],[94,"Pu","Plutonium",3,7,244,640,3228],[95,"Am","Americium",3,7,243,1176,2607],[96,"Cm","Curium",3,7,247,1340,3110],[97,"Bk","Berkelium",3,7,247,986,2627],[98,"Cf","Californium",3,7,251,900,1470],[99,"Es","Einsteinium",3,7,252,860,null],[100,"Fm","Fermium",3,7,257,1527,null],[101,"Md","Mendelevium",3,7,258,827,null],[102,"No","Nobelium",3,7,259,827,null],[103,"Lr","Lawrencium",3,7,266,1627,null],[104,"Rf","Rutherfordium",4,7,267,null,null],[105,"Db","Dubnium",5,7,268,null,null],[106,"Sg","Seaborgium",6,7,269,null,null],[107,"Bh","Bohrium",7,7,270,null,null],[108,"Hs","Hassium",8,7,277,null,null],[109,"Mt","Meitnerium",9,7,278,null,null],[110,"Ds","Darmstadtium",10,7,281,null,null],[111,"Rg","Roentgenium",11,7,282,null,null],[112,"Cn","Copernicium",12,7,285,null,null],[113,"Nh","Nihonium",13,7,286,null,null],[114,"Fl","Flerovium",14,7,289,null,null],[115,"Mc","Moscovium",15,7,290,null,null],[116,"Lv","Livermorium",16,7,293,null,null],[117,"Ts","Tennessine",17,7,294,null,null],[118,"Og","Oganesson",18,7,294,null,null]
];

const FAMILY_COLORS = {
  "Alkali Metal":"#fb7185","Alkaline Earth":"#fbbf24","Transition Metal":"#60a5fa",
  "Post-transition Metal":"#94a3b8","Metalloid":"#2dd4bf","Nonmetal":"#a3e635",
  "Halogen":"#c084fc","Noble Gas":"#f472b6","Lanthanide":"#facc15","Actinide":"#fb923c","Unknown":"#9ca3af"
};
// Real pure-element colour approx. Edit freely.
const REAL_COLORS = {H:"#ffffff",He:"#fff7cc",Li:"#d9d9d9",C:"#2b2b2b",N:"#e8f4ff",O:"#dbeafe",F:"#fef9c3",Ne:"#ff6b35",Na:"#e5e7eb",Mg:"#d1d5db",Al:"#c0c6ce",Si:"#5b6472",P:"#e11d48",S:"#facc15",Cl:"#a3e635",Ar:"#e0e7ff",K:"#c4b5fd",Ca:"#e7e5e4",Fe:"#8a8d8f",Co:"#7c8db5",Ni:"#c9c2a3",Cu:"#b87333",Zn:"#a8b6c1",Br:"#7f1d1d",Ag:"#e5e7eb",Sn:"#cbd5e1",I:"#4c1d95",Xe:"#bfdbfe",Au:"#d4af37",Hg:"#c0c0c0",Pb:"#64748b",U:"#a3a380"};

// Life contexts + story. Add more symbols here as we research each element.
const EXTRA = {
  H:{life:["body","home","space"],uses:["Water","Stars","Fuel"],story:"The lightest element. In water in you, and the fuel stars burn."},
  He:{life:["home","space"],uses:["Balloons","Cooling magnets","Stars"],story:"So light it escapes Earth. In balloons, and made inside stars."},
  Li:{life:["phone","home"],uses:["Batteries","Medicine"],story:"Soft metal that powers your phone battery."},
  C:{life:["body","home","earth"],uses:["Life molecules","Diamond","Graphite pencil","Steel"],story:"Basis of life's molecules. Diamond, pencil lead, and you are all carbon stories."},
  N:{life:["body","earth","space"],uses:["Air","Fertiliser","Proteins"],story:"Most of the air you breathe, and part of every protein in you."},
  O:{life:["body","home","earth"],uses:["Breathing","Water","Rust","Rocks"],story:"You breathe it, drink it in water, and it rusts iron."},
  Na:{life:["body","home"],uses:["Salt","Nerves","Soap"],story:"With chlorine it is table salt. Alone it explodes in water."},
  Mg:{life:["body","home","earth"],uses:["Chlorophyll","Flares","Alloys"],story:"At the centre of chlorophyll, the green in leaves."},
  Al:{life:["home","phone","earth"],uses:["Foil","Cans","Planes"],story:"Light metal in foil, cans and aircraft. Once worth more than gold."},
  Si:{life:["phone","home","earth"],uses:["Computer chips","Sand","Glass"],story:"Sand and stone, refined into the brain of your phone."},
  P:{life:["body","home"],uses:["DNA","Bones","Matches"],story:"In your DNA and bones. Glows and catches fire easily in one form."},
  S:{life:["body","earth","home"],uses:["Eggs smell","Rubber","Volcanoes"],story:"Yellow element of volcanoes and rotten-egg smell."},
  Cl:{life:["body","home"],uses:["Salt","Pools","Bleach"],story:"Greenish gas that disinfects pools, and half of table salt."},
  K:{life:["body","home"],uses:["Bananas","Nerves","Fertiliser"],story:"Your nerves fire with potassium. Bananas are famous for it."},
  Ca:{life:["body","home","earth"],uses:["Bones","Teeth","Shells","Cement"],story:"Your bones and teeth, seashells, and cement."},
  Fe:{life:["body","home","earth"],uses:["Blood","Steel structures","Magnets","Steelpan"],story:"Hard magnetic metal. In your blood, Earth's core, bridges and steelpan. With carbon it makes steel."},
  Cu:{life:["home","phone","body"],uses:["Electric wires","Pipes","Coins"],story:"Reddish metal that carries electricity through your home and phone."},
  Zn:{life:["home","body"],uses:["Galvanised steel","Batteries"],story:"Coats steel so it does not rust."},
  Ag:{life:["home","phone"],uses:["Jewellery","Mirrors","Electronics"],story:"Best electrical conductor of all metals, and classic jewellery silver."},
  Sn:{life:["home"],uses:["Tin cans","Solder"],story:"Coats food cans and solders electronics."},
  I:{life:["body","home"],uses:["Thyroid","Antiseptic","Salt"],story:"Your thyroid needs a trace of iodine."},
  Au:{life:["home","phone","earth"],uses:["Jewellery","Electronics","Money"],story:"Never rusts, stretches thinner than hair, made in colliding stars."},
  Hg:{life:["home"],uses:["Thermometers old","Lamps"],story:"Liquid metal. Beautiful, dense, and poisonous."},
  Pb:{life:["home","earth"],uses:["Car batteries","Weights"],story:"Very dense, soft, poisonous metal. Once in paint and petrol."},
  U:{life:["earth","space"],uses:["Nuclear power","Dating rocks"],story:"Heavy radioactive metal that powers reactors and dates ancient rocks."}
};

function familyOf(n, group){
  if(n>=57 && n<=71) return "Lanthanide";
  if(n>=89 && n<=103) return "Actinide";
  if(n===1) return "Nonmetal";
  if(group===1) return "Alkali Metal";
  if(group===2) return "Alkaline Earth";
  if(group>=3 && group<=12) return "Transition Metal";
  if([5,14,32,33,51,52,84].includes(n)) return "Metalloid";
  if(group===17) return "Halogen";
  if(group===18) return "Noble Gas";
  if([13,31,49,50,81,82,83,113,114,115,116].includes(n)) return "Post-transition Metal";
  if(n>=104) return "Unknown";
  return "Nonmetal";
}

const ELEMENTS = RAW_ELEMENTS.map(([number,symbol,name,group,period,mass,melt,boil])=>{
  const family = familyOf(number, group);
  const extra = EXTRA[symbol] || {};
  let x = group, y = period;
  if(number>=57 && number<=71){ x = number-53; y = 9; }       // La row
  if(number>=89 && number<=103){ x = number-85; y = 10; }     // Ac row
  return {
    number, symbol, name, group, period, x, y, mass, melt, boil, family,
    color: FAMILY_COLORS[family] || "#9ca3af",
    realColor: REAL_COLORS[symbol] || FAMILY_COLORS[family] || "#9ca3af",
    life: extra.life || [],
    uses: extra.uses || [],
    story: extra.story || `${name} is element ${number}, a ${family.toLowerCase()}. Full story coming in the research layer.`,
    links: [],
    russell: null // filled later from Secret of Light / 1926, do not guess here
  };
});
