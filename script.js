const driveView     = id => `https://drive.google.com/file/d/${id}/view`;
const driveDownload = id => `https://drive.google.com/uc?export=download&id=${id}`;
const driveEmbed    = id => `https://drive.google.com/file/d/${id}/preview`;

const SUBJECTS = [
  { id:"coa",   name:"Computer Organization & Architecture", short:"COA",   icon:"⚙️",  color:"s-purple", chapters: getCOAChapters() },
  { id:"os",    name:"Operating Systems",                    short:"OS",    icon:"💻",  color:"s-blue",   chapters: getOSChapters() },
  { id:"cn",    name:"Computer Networks",                    short:"CN",    icon:"🌐",  color:"s-green",  chapters: getCNChapters() },
  { id:"ds",    name:"Data Structures & Programming",        short:"DS",    icon:"🌳",  color:"s-orange", chapters: getDSChapters() },
  { id:"algo",  name:"Algorithms",                           short:"ALGO",  icon:"🔍",  color:"s-red",    chapters: getAlgoChapters() },
  { id:"dbms",  name:"Database Management System",           short:"DBMS",  icon:"🗄️",  color:"s-cyan",   chapters: getDBMSChapters() },
  { id:"cd",    name:"Compiler Design",                      short:"CD",    icon:"⚡",  color:"s-yellow", chapters: getCDChapters() },
  { id:"toc",   name:"Theory of Computation",                short:"TOC",   icon:"🤖",  color:"s-pink",   chapters: getTOCChapters() },
  { id:"dl",    name:"Digital Logic",                        short:"DL",    icon:"🔌",  color:"s-teal",   chapters: getDLChapters() },
  { id:"dm",    name:"Discrete Mathematics",                 short:"DM",    icon:"📐",  color:"s-purple", chapters: getDMChapters() },
  { id:"la",    name:"Linear Algebra",                       short:"LA",    icon:"🔢",  color:"s-blue",   chapters: getLAChapters() },
  { id:"calc",  name:"Calculus & Optimization",              short:"CALC",  icon:"📈",  color:"s-green",  chapters: getCalcChapters() },
  { id:"prob",  name:"Probability & Statistics",             short:"PROB",  icon:"🎲",  color:"s-orange", chapters: getProbChapters() },
  { id:"cprog", name:"C Programming",                        short:"C",     icon:"💾",  color:"s-red",    chapters: getCProgChapters() },
  { id:"fc",    name:"Fundamental of C Language",            short:"FC",    icon:"🖥️",  color:"s-cyan",   chapters: getFCChapters() },
  { id:"fem",   name:"Foundation of Engineering Math",       short:"FEM",   icon:"📊",  color:"s-yellow", chapters: getFEMChapters() },
  { id:"ga",    name:"General Aptitude",                     short:"GA",    icon:"🧠",  color:"s-pink",   chapters: getGAChapters() },
  { id:"va",    name:"Verbal Aptitude",                      short:"VA",    icon:"📝",  color:"s-teal",   chapters: getVAChapters() },
  { id:"bcs",   name:"Basics of Computer System",            short:"BCS",   icon:"🖱️",  color:"s-purple", chapters: getBCSChapters() },
];

function getCOAChapters() { return [
  { code:"CH-01", name:"Basics of COA", lectures:[
    {num:1, title:"Basics and Prerequisites", videoId:"1NcaXfsBVmBcxObbNGLmQbjTRmdYgDAO2", notesId:"1tRd3KVEgdQPMjXpCkvHyjb0EDf2TzQdQ", dppPdfs:[], dppVideos:[]},
    {num:2, title:"Basics and Registers", videoId:"1Af7yIsT-nsr-uXdgNautyoc5IqqM4tmW", notesId:"1Nc9-zM1TlfLNmnSIxSihGaNM6YDpSdZT", dppPdfs:[], dppVideos:[]},
    {num:3, title:"Registers and Memory Access", videoId:"1z5IB62g3Hxk-l52YC2e_H2DQTx56LwYx", notesId:"1XUhTAn4pINoQO9z0EbQ9E_jGnsfsvcN_", dppPdfs:[], dppVideos:[]},
    {num:4, title:"Micro-operations Part 01", videoId:"1xgBLjeHPSd5YofEQRUIsQMRPbw_wFWWY", notesId:"1qxNGbfUZlxUbH-SaLtn2Rmnw2MLRk_eM", dppPdfs:[], dppVideos:[]},
    {num:5, title:"Micro-operations Part 02", videoId:"1qL6d4uVE4z9EmvjzxVvdIz5sTekK9CDg", notesId:"1WqW1giRXd3spjj1SOv4BGG0Hmhvvyx-j", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[
    {title:"Basics of COA — DPP 01", id:"1e83syPiUXQywi8-E_wCXkkh9Sj6n7EH6"},
    {title:"Basics of COA — DPP 01 Discussion Notes", id:"1Dh5RWVJqcFlP_mm5Ekmj5JweuswKJcTj"},
  ], dppVideos:["1sAARxiUDB5h7XOyTsd1vfX0dzrT60Nq3"] },
  { code:"CH-02", name:"Instruction & Addressing Modes", lectures:[
    {num:1, title:"Instructions Part 01", videoId:"1Gwj1vB1CEZiHaZSz2XofoDF6CcSIN_jJ", notesId:"1aWxyecNF3nPvZHEttSj2_DCGGKf_rpio", dppPdfs:[], dppVideos:[]},
    {num:2, title:"Instructions Part 02", videoId:"139NG4zTFK5Q5y2a_gIeHjld4B3BFjaX7", notesId:"1ewg1OHcWDoME-e2qeax4IGgSKChaUzwI", dppPdfs:[], dppVideos:[]},
    {num:3, title:"Instructions Part 03", videoId:"10KW1SKZz3NFe_fxGoiL2co8kj8Wn_nv5", notesId:"1j2ZKSKcGV6rnqmsSQdYZkut8NsISKwSv", dppPdfs:[], dppVideos:[]},
    {num:4, title:"Addressing Modes Part 01", videoId:"1sP-uBueQEuQxzvSZnWHAfEqTA97r7HFr", notesId:"1WGqk2C0oOqY6ffefe6wk7cagmYm26--c", dppPdfs:[], dppVideos:[]},
    {num:5, title:"Addressing Modes Part 02", videoId:"11R3WwcJlZurB4LmA1pE6wZc-52Am7fYK", notesId:"15DiLTYTppDvyhp2-lzHQbqWRsXiO7yxU", dppPdfs:[], dppVideos:[]},
    {num:6, title:"Addressing Modes Part 03", videoId:"1tdVmLmbPlA9wtNl8nQpEmvLPfABEVPDn", notesId:"1hDgrejEd9LZmt_G8CPvAeUjFoMLajrwm", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[
    {title:"Instruction & Addressing — DPP 01", id:"10ey6iNlkK-3P62rb5w9JjS5ORRxqulqW"},
    {title:"Instruction & Addressing — DPP 01 Discussion Notes", id:"1Rsh2BtDpJorG2yIBg4h_6O2losA9-3Ld"},
    {title:"Instruction & Addressing — Extra DPP", id:"1itYimJ3JmxoGmkbeHFe6jUwak3znn1lw"},
    {title:"Instruction & Addressing — Extra DPP Discussion", id:"1hS81NmNtjfyLIQQ-yf8RkHTIsQp3miDj"},
  ], dppVideos:["1nkDOT08c5ujyjsO9eHbfTGfysGofnWK8","1Xl-BbGYx_pQvAo1PTFNmhQ0zYfzCmY0r"] },
  { code:"CH-03", name:"CPU and Control Unit", lectures:[
    {num:1, title:"CPU and Data Path", videoId:"1_bYZtudoRQeelhO96vtv0oQoNsqABtFe", notesId:"1e_MSgHlVkKOpw-EW_MMWIhG44fpJkEXG", dppPdfs:[], dppVideos:[]},
    {num:2, title:"Control Unit Part 1", videoId:"1L7HFGhxgTQVbMyllcHKuR33QuciZ-C0q", notesId:"1SmQ_bAJ3O7oIYGfm9QkS8MpfvSj1CYl0", dppPdfs:[], dppVideos:[]},
    {num:3, title:"Control Unit Part 2", videoId:"1zlvDJvK0wkhiOJIOuynp2-ifr4F0M8o7", notesId:"1n3njMizluyw7Ku4twgB1Y7cPTR66U0dX", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[
    {title:"CPU & Control Unit — DPP 01", id:"15lZDUDUQFegCvGzUmbJzf-2C28ii3qte"},
    {title:"CPU & Control Unit — DPP 01 Discussion Notes", id:"1cMLC26LMMScPkBTI1D9MS5qTUeptXoVk"},
  ], dppVideos:["1nsCYS2LNWbh5mxkYPUwhewz9Vw5znGCc"] },
  { code:"CH-04", name:"Floating Point Representation", lectures:[
    {num:1, title:"Floating Point Representation", videoId:"1exFe2A4wt62eR9m0BiiA2rgAwvOonN2u", notesId:"1AxU8EuGs30Fe5hiEV_2XUuFxaKZFCRTd", dppPdfs:[], dppVideos:[]},
    {num:2, title:"IEEE-754 Floating Point", videoId:"11b7vjwANV4q3VjKJadnYynlraYfjQis9", notesId:"1fxiRGFM7m1i7NrkDAVqCz3kbbjs9bu6w", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[
    {title:"Floating Point — DPP 01", id:"1jakvVvCplE3w3R8xFmWfW4788-FAv6oH"},
    {title:"Floating Point — DPP 01 Discussion Notes", id:"1T60VDLWBstinVEb-YfpXUOnbTllFPuKD"},
  ], dppVideos:["10RgW1YQ8DCKhTp_B0p6edXkBp4jr9Khl"] },
  { code:"CH-05", name:"IO Organization", lectures:[
    {num:1, title:"IO Interface", videoId:"1G2fz2e71Ii2_L6LZutq9hc1Pry1lOcxJ", notesId:"1byp1tFcshqlQDbNy3XM-WhgQsnsbXQXt", dppPdfs:[], dppVideos:[]},
    {num:2, title:"Interrupt", videoId:"1GTYOf_vLSHKQSiOtuMh5geP_YKYF31K5", notesId:"1CSB7P-31YK9kj-pw_CHuTj59yjD3dh9e", dppPdfs:[], dppVideos:[]},
    {num:3, title:"DMA", videoId:"1ZwlvWK6zfXXhNzmUviWevtx0U8zcZkHU", notesId:"1jNkKv2Ihxv9puo2mGfn2FqbxAfud4sQV", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[
    {title:"IO Organization — DPP 01", id:"19IXg03LPrVYhFSO4xFfpqZfXUc0UhJ8Q"},
    {title:"IO Organization — DPP 01 Discussion Notes", id:"1--8oodPxZiNAl6nTNAxjSZBYCYTLOF5k"},
  ], dppVideos:["17y9Wu9RmQs7dlPz9ok_Ja9frxMnb4KHU"] },
  { code:"CH-06", name:"Memory Organization", lectures:[
    {num:1, title:"Introduction", videoId:"13PMjZck8g4B9ez_F23vth3rU1fsXgGZS", notesId:"1xAXHogYzfQjUWqdRZYS6tJqItgcQh4Di", dppPdfs:[], dppVideos:[]},
    {num:2, title:"RAM and ROM", videoId:"1LkxBe8ynejTqJvt6RZPHtBDIT8sT2nAn", notesId:"1Q_lvx-n2q2iLwgo5qsK9CyqY5FtXZO7K", dppPdfs:[], dppVideos:[]},
    {num:3, title:"Chip Organization", videoId:"1Bb0Qn2DuS5bBQkGpcge1tDKfNvu7QUIG", notesId:"1Si78zUhoJ8IzbD0KrqOQD_HL_NYD6eym", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[
    {title:"Memory Organization — DPP 01", id:"1AB9GY5-wBo3lrzIUS8Xvg6rjcbIACRy4"},
    {title:"Memory Organization — DPP 01 Discussion Notes", id:"13sFxlybaFFQRtGNTDas3-siLfoUIzlP6"},
  ], dppVideos:["1NY-gKvpGt8z23B42FB9Ju6a74lwPx0wQ"] },
  { code:"CH-07", name:"Cache Organization", lectures:[
    {num:1, title:"Introduction", videoId:"1REvWzK0FvSgkWxn2h65JuSAO5lIq6EoB", notesId:"18mb4bkk8dl6ePsg_ySgVNPEk5vBbk8od", dppPdfs:[], dppVideos:[]},
    {num:2, title:"Average Memory Access Time", videoId:"1INSDLLHETPh6RIqO8tsdmIOPK23HSOm1", notesId:"1YWDjQbWYCoaFQ5wQp2ZSd60QcHjzUfFx", dppPdfs:[], dppVideos:[]},
    {num:3, title:"Mapping and Direct Mapping", videoId:"1Qvx9CmU1eiX6tx1w7QXfOVBMUV_TKwqT", notesId:"1h6RT7DtrFdEf70tLiOEU5_gCgUlhhMK_", dppPdfs:[], dppVideos:[]},
    {num:4, title:"Set Associative & Fully Associative", videoId:"1ghDn8nGwlBBhjsZMaRaKvmXuby8lLH2R", notesId:"1roBdOpW4JtvDHFtlrAoqw4f0GHE5z7Ew", dppPdfs:[], dppVideos:[]},
    {num:5, title:"Mapping Questions", videoId:"1kAqcoAL8kDziVIH6xTIpRMvMjx8mUoPW", notesId:"1zO4qDM6SAOAKsXz8774OfskMegFm1YGh", dppPdfs:[], dppVideos:[]},
    {num:6, title:"Cache Block Replacement", videoId:"1THVTeWR72xIxmEYxqLZhP-NA7BAeai71", notesId:"1fjnwDDKDFwAkoW7kw84kx5_mMNb9Xw1K", dppPdfs:[], dppVideos:[]},
    {num:7, title:"Mapping Hardware", videoId:"1w2iAjvTYwms82j7PcTciMkCnHUD7DqrI", notesId:"1n05DL3pgOE1hNIwj4mn4D83aJQSUgiFu", dppPdfs:[], dppVideos:[]},
    {num:8, title:"Types of Cache Miss", videoId:"1q8HV18ibgYnEbSrXUBJtGT6Zc-GMsmi7", notesId:"1lv3OW7EAQW0du9HWv4etVtoZAbWgMobq", dppPdfs:[], dppVideos:[]},
    {num:9, title:"Array Access", videoId:"1ROojmIgnZGRQ44SvDc_eN9RIOzRyS39J", notesId:"175_6YZf9d2G0uShT4evJwE61mOm6YL46", dppPdfs:[], dppVideos:[]},
    {num:10, title:"Multilevel Cache", videoId:"1Rewe5aUmQOHofIB9arrN3XhuLDfrFLdJ", notesId:"1nIM9KKl56vFe2dzLdr4INepSE21wMRXc", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[
    {title:"Cache Organization — DPP 01", id:"1s_BCZ21nvjPzDCeS5eunmpOKf3Mk9z1v"},
    {title:"Cache Organization — DPP 01 Discussion Notes", id:"1Qw_C4iAKReyhYLsNQDcazxkN47J5wRbx"},
    {title:"Cache Organization — DPP 02", id:"19f_iiDseuhpp3ylwXYLL_jUI65keG1S-"},
    {title:"Cache Organization — DPP 02 Discussion Notes", id:"1OE5WI9rGtUqwLoJTyE-FYmAl5M6eR6wA"},
  ], dppVideos:["1lG87nSI0-1CNc0CPpLquOZyxJdd1kvrr","1vBPXL-MrSXoAVY_-de1yFIXW3abWpnQZ"] },
  { code:"CH-08", name:"Disk", lectures:[
    {num:1, title:"Magnetic Disk Introduction", videoId:"1uabl-7aO7Jrr41H6uQC-48U9yr9-teNM", notesId:"1W8uF-3jjsBtPRHhkrKW--RTejohB9jxq", dppPdfs:[], dppVideos:[]},
    {num:2, title:"Disk Access", videoId:"1DCdBsG-yzvtkjmriq-pBWEfTqyqoPWGu", notesId:"1cvpn9ra-TIAzUsMXL3WkiTzyNIdc5gnS", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[
    {title:"Disk — DPP 01", id:"1kyLs6KVvqaNOq5tm3A7QVENFUloBmZGR"},
    {title:"Disk — DPP 01 Discussion Notes", id:"1106razYkVFewM0E09sd5OwPw7pEXGDot"},
  ], dppVideos:["10AjTVYByJfoYOaREAnezaSPuc9-yex7M"] },
  { code:"CH-09", name:"Pipeline Processing", lectures:[
    {num:1, title:"Introduction", videoId:"1CtHcfwxUvb2a4X4AkCRiOmwyv7zPbbSJ", notesId:"1W3lV5Nu1h7AeozWxqxBUZCFQV5XRduQu", dppPdfs:[], dppVideos:[]},
    {num:2, title:"Synchronous Pipeline", videoId:"1MVYqzHTpVSedWVfENdKPtXdszQeUO9Kc", notesId:"1qzQ5Mjk7cGnVTBvzHTQVdbzTPXu9f8c-", dppPdfs:[], dppVideos:[]},
    {num:3, title:"Instruction Pipeline", videoId:"1J91wklx5UZR8xmCuOroILerqmboyt5Ec", notesId:"1nZaOh93mqc48iQtFYJzn_cboljLMrCbo", dppPdfs:[], dppVideos:[]},
    {num:4, title:"Pipeline Hazard", videoId:"1qhfat7piEVnT-2JepkhAtCJYxIo4PxjE", notesId:"1VP-Gtxl7xsTgBF75pqkt8JVDA7lGWcti", dppPdfs:[], dppVideos:[]},
    {num:5, title:"Hazard Classification and CPI", videoId:"1BjOIoXtYhpeppATnXf_JX377rjZgHl9S", notesId:"13mPaXYD3sbBbJ7sW7SoD5DBqJ1z6Gq1E", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[
    {title:"Pipeline Processing — DPP 01", id:"1wLvoDtY40Kl6i1ujLj7lBafr-vGboxA9"},
    {title:"Pipeline Processing — DPP 01 Discussion Notes", id:"1QU4END433xBTWzt_vu88dIbKX4ZMuW3B"},
  ], dppVideos:["1IEllkclKGuquAOGyKNYvmpsiSZf_RY-U"] },
];}

function getOSChapters() { return [
  { code:"CH-01", name:"Basics of OS", lectures:[
    {num:1, title:"Basics of OS One Shot", videoId:"1c-htx99Iq2wWpFOV-NURIqb2u34NOz_d", notesId:"14jlrR5lq8IaFD_6cHyPzOnPH1qa0JT2V", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[], dppVideos:[] },
  { code:"CH-02", name:"Process Management", lectures:[
    {num:1, title:"Process and Process Control Block", videoId:"1cnWG8wPqpERxpqW6rTVBfRZH_svtzF_l", notesId:"1s02_CDG9FOb3bspemK5qs4AGYOjzLQ6Y", dppPdfs:[], dppVideos:[]},
    {num:2, title:"Process State Transition", videoId:"1KNwwqEilqydZTElbqkxEiVzfWYtLtnU7", notesId:"1368ASYjWzRHCWRiT59f5lSitGfDdvCeo", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[
    {title:"Process Management — DPP 01 Discussion Notes", id:"1tmaJ4cRAbxo0-br1jZ5zw5unL7y2cFzf"},
  ], dppVideos:["1J3PIW5U3i9lxpwXqhKR2Pq16diC7P7Xj"] },
  { code:"CH-03", name:"CPU Scheduling", lectures:[
    {num:1, title:"FCFS SJF Algorithm", videoId:"1Gmu0-4_QeJJIxHeH2LO5mJcwfzDA0sEu", notesId:"1Zh-cLaWpfTGSBJo13c4wKMpx9Gg98l7j", dppPdfs:[], dppVideos:[]},
    {num:2, title:"SRTF HRRN LJF LRTF Algorithm", videoId:"1mXd4sT6jFKb4L_5a1YAwEWh0ai5EG2an", notesId:"1VwNUJpJGX9EKnCPwyyXY0f2RvQBm01pO", dppPdfs:[], dppVideos:[]},
    {num:3, title:"LJF LRTF Algorithms", videoId:"18COXptDqImZYvSigD47mEPUNVYrWqNcI", notesId:"1Ta5ZNjDYUpxLY4uoODX2V3p3APj1GIJK", dppPdfs:[], dppVideos:[]},
    {num:4, title:"HRRN Priority Based Algorithm", videoId:"1AOrLqwV4dTPp-a2soDmx1GjtHhOXakKj", notesId:"1nhX0y0WPxuNcFecnx8a2YNtpSdkoi8nJ", dppPdfs:[], dppVideos:[]},
    {num:5, title:"Round Robin Multilevel Queue Scheduling", videoId:"1HcdO_XWLSVINVbsRSqhDioklehaH4gwH", notesId:"1VM9mqFgw9EqtaT0SBm79uSVLM1u-sih7", dppPdfs:[], dppVideos:[]},
    {num:6, title:"CPU Scheduling Questions", videoId:"1dsTkya5j3PFyKOl6PGIjn6Ulhe7q3nhC", notesId:"1gT4s9x7V1Rvv_q94l2m1k86g62PSEbm-", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[
    {title:"CPU Scheduling — DPP 01 Discussion Notes", id:"1ijXA4xDt4OkqTII_2HeTQ6sSkAuCvvPm"},
  ], dppVideos:["1l7nkF7UpKc4ZTPj4RK86jd3j4KxtuwM7"] },
  { code:"CH-04", name:"Multithreading", lectures:[
    {num:1, title:"Multithreading One Shot", videoId:"1wCQ3n_o6TAbwbdEk_S41ti2VBKNozPRv", notesId:"1n1mnUnRuGznpvSCQPEUNfxEuZJcf3qsP", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[], dppVideos:[] },
  { code:"CH-05", name:"Process Synchronization", lectures:[
    {num:1, title:"Race Condition", videoId:"1H9ULbc0SG6tdzLQHoJW5ETFkbOT_6abS", notesId:"1tCe3astsaIAuPbX-G454_-2PP0GAb43G", dppPdfs:[], dppVideos:[]},
    {num:2, title:"Critical Section and Its Solution", videoId:"1x1ofQn5H56toJhK0ywnvYEkFE3SORswZ", notesId:"1x5rA_S1EBaUW3qr6ibGkCzv1Njkv6ZH8", dppPdfs:[], dppVideos:[]},
    {num:3, title:"2 Process Solution", videoId:"1nF2i_Lnzb9RhKf6s635Jcn6NEEKBdqW2", notesId:"1hKGtqMnNhx5UuEZs4UwfRPT8lEPM1iE3", dppPdfs:[], dppVideos:[]},
    {num:4, title:"Hardware Solution", videoId:"1t9xGwMGQ_cuk4ajjh3_TssjTVBqzqJmh", notesId:"1GllPy7oKR6LufTtdML0uzdvAUbvIpJBZ", dppPdfs:[], dppVideos:[]},
    {num:5, title:"Semaphore (Recorded)", videoId:"1Tvt6Dug_9Dn5Jd1PtnzJ4wiyJ4NtGWHf", notesId:"1DUc_cltrmZ82jAgOo90uXB3XxuQw2hi7", dppPdfs:[], dppVideos:[]},
    {num:6, title:"Questions on Semaphore", videoId:"1lSV2_i_KR3Hrhh018vremjSSKllosCCV", notesId:"1QEXOrV7NZijo1p7KQNV4nW7JkWG0kYSy", dppPdfs:[], dppVideos:[]},
    {num:7, title:"Classical Synchronization Problems", videoId:"1qHHTLsdmqC9uZCJhOyOelmbe7naATkJp", notesId:"1QEXOrV7NZijo1p7KQNV4nW7JkWG0kYSy", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[
    {title:"Process Synchronization — DPP 01 Discussion Notes", id:"1Fe8-d1wg5aXK5BlFugF0_ywohrKfcqXL"},
  ], dppVideos:["1rb4tfJZwhM-mzDx9kUANiKTGDjh09Tku"] },
  { code:"CH-06", name:"Deadlock", lectures:[
    {num:1, title:"Deadlock and Deadlock Prevention", videoId:"1v5tFtyHC1GemS36h-XhjWViu3-SvhdFJ", notesId:"1Xs7ZswHPpNIlCTw315pOiwY8X34dQoOc", dppPdfs:[], dppVideos:[]},
    {num:2, title:"Deadlock Avoidance and Bankers Algorithm", videoId:"12Kg3ryNE2rDY_ZRafpxlWe38Cb3n2Vgp", notesId:"1v5ns7HZBbTXHOMOonrDrTK-dJXwb8XLF", dppPdfs:[], dppVideos:[]},
    {num:3, title:"Deadlock Questions", videoId:"1x3kdDa_vd163t35oIe6xRSXElTzzG791", notesId:"1RckuoQkdcOqC_sh6ATDchW7qQqv2pJTd", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[
    {title:"Deadlock — DPP 01 Discussion Notes", id:"13uLIfcAU5O4-APSEai-Tyqr_o36QjhUX"},
  ], dppVideos:["1Ru5ivi0_vhL5MBsktE6x6zpLRC6VVrze"] },
  { code:"CH-07", name:"Memory Management", lectures:[
    {num:1, title:"Memory Management Techniques", videoId:"1jdCxOF7G2c2KI2q1p9xxnBodEPeW3u51", notesId:"1cHr3zU-Wk4EPxucI0Q4LlkQ662XDMoL3", dppPdfs:[], dppVideos:[]},
    {num:2, title:"Paging and Address Translation", videoId:"1RyksHJPAUVPyq3l6KWnSzs_ZvVz2txrO", notesId:"1FPKeVV2zHkzVstP_u-Fbcu-309H2W9Vx", dppPdfs:[], dppVideos:[]},
    {num:3, title:"Translation Lookaside Buffer TLB", videoId:"1l-_diGM-EBWrPQwhIgfBwK076-RiGG_h", notesId:"16JzmZQcxsgu9G2EMNmyDKh7FFHoE7rRz", dppPdfs:[], dppVideos:[]},
    {num:4, title:"Segmentation", videoId:"1W7hCc_ou8Dvlh9R5-pIZN7iMGtwuobm0", notesId:"1QGKK0px2COr3l_S0XJjWYjaDjBITReEY", dppPdfs:[], dppVideos:[]},
    {num:5, title:"Virtual Memory", videoId:"1jO0bzLy6dCO4nek07D71nY1GBONokanj", notesId:"1-uvYFyTkPeMPO53nn0CtGgP7cyWONihb", dppPdfs:[], dppVideos:[]},
    {num:6, title:"Effective Memory Access Time", videoId:"11TQns66jI_UdtSyPp5LM_1vQV9pB_2wo", notesId:"17w1gDvXYI6YbizkUuuc4ZizuDCdSsndQ", dppPdfs:[], dppVideos:[]},
    {num:7, title:"Page Replacement Algorithms", videoId:"1HbFVbgle59l-3223MpeUUREbKWRLqXPv", notesId:"1cPsxpQOw847fDKgkbzrv5Ihm-kNk2jRG", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[
    {title:"Memory Management — DPP 01 Discussion Notes", id:"1sT51RUoTPOIYtcU6nfbAQdzYWeTac_KH"},
    {title:"Memory Management — DPP 02 Discussion Notes", id:"17iKSwLOcTw0vrrhYP7hTe9TpHlMJBpUe"},
  ], dppVideos:["1NNWJLOUyemyAJALlk-vg2rBp2nk76TpC","1ClvFOvzMJF5a-J2JAco5ZJo9B851LMP0"] },
  { code:"CH-08", name:"File System", lectures:[
    {num:1, title:"File System", videoId:"1W96KF-gMzB6Zx7lCf7muSghV3dZkKoBd", notesId:"1xblCn17_Z9AOOIQ07bMNPP5E5PbtmxuQ", dppPdfs:[], dppVideos:[]},
    {num:2, title:"File Allocation Methods", videoId:"1IjFLz2AVmDh20jMGfo3D7shnUAv4s5Dw", notesId:"1yDQ_I_4EnU8S4fdz76iGAXi1YIL-6WqV", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[], dppVideos:[] },
  { code:"CH-09", name:"Disk Scheduling Algorithm", lectures:[
    {num:1, title:"Disk Scheduling One Shot", videoId:"1iQxpNAzwEUUQRXtzjG0DWQxcfxxILN-3", notesId:"1i9_LoocZDus3yGXRVJz8FrpL5RZ1fmXo", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[
    {title:"Disk Scheduling — DPP 01 Discussion Notes", id:"1dIKfWKGrbRvWLbwrMDrJQQcJ3I4w0eCj"},
  ], dppVideos:["1_d9KomKRp0kTHiiTbVKbn5ATsC6WofBG"] },
];}

function getCNChapters() { return [
  { code:"CH-01", name:"IP Address, Subnetting & Supernetting", lectures:[
    {num:1, title:"Part 01", videoId:"1AZKA51_B6iOZXObX5axESz1jnuAqx2cq", notesId:"1pakqiM5Q0jvnFfog8-Lxikc9XC96xS_N", dppPdfs:[], dppVideos:[]},
    {num:2, title:"Part 02", videoId:"1vSkCrJGei5zIiiymAyTAUJIcNry31dEj", notesId:"1Lod7ZhCkWMHso53VzWnJWuBTFKZls93x", dppPdfs:[], dppVideos:[]},
    {num:3, title:"Part 03", videoId:"1E-2ADFLCZu2yoM_N3DajYUlaODJ-BjCV", notesId:"1VNiAcJkW1MgT4XQimRkKxFd2RoDdJKaU", dppPdfs:[], dppVideos:[]},
    {num:4, title:"Part 04", videoId:"1XcGr_njJqE5PHtYRHM3YWKABWo145H5N", notesId:"1AkzBHyT-kneCzwUz9n3amxk7eMN1jAfc", dppPdfs:[], dppVideos:[]},
    {num:5, title:"Part 05", videoId:"1mjqf3b-j7tHYhJo9N9aNKvTZeOOkqJur", notesId:"1JDgyYE6JtyO18FKq4uZk82cRRtT2JfQ-", dppPdfs:[], dppVideos:[]},
    {num:6, title:"Part 06", videoId:"1b5TAAyaGuSMNPdW--ezGRmW_2j8VWFGk", notesId:"1S1HZOsFdavgg7lmheQzJUPNqC9cQ5TVx", dppPdfs:[], dppVideos:[]},
    {num:7, title:"Part 07", videoId:"1bBLg0z0jsWkyjpYQskCEUmn_WHpyyghE", notesId:"19U9bgOAubXqHErX2mr5Z9oUGJFK6Qe3o", dppPdfs:[], dppVideos:[]},
    {num:8, title:"Part 08", videoId:"1hmM3Su9vxHs4QwhAGyKtD1jbmpxdW3On", notesId:"1xsBEFr6OMkyaB2BErichAVPumQ8CaVAU", dppPdfs:[], dppVideos:[]},
    {num:9, title:"Part 09", videoId:"1gLFVlH_nG0h27KnTuWPFSjArDWyTNP-l", notesId:"1zLijEYWef4OVbIY36gF1oFBRhO9uYK7t", dppPdfs:[], dppVideos:[]},
    {num:10, title:"Part 10", videoId:"1qOmRv6XMhI2pQnKcrRiOyWbP9Eyysudi", notesId:"13UuSLKpY5hepviGX7yghU1271ey6PUBs", dppPdfs:[], dppVideos:[]},
    {num:11, title:"Part 11", videoId:"1o2YVsVZCTvlQC4EHRMlBB3IxMk95cb2S", notesId:"1IsKZsZcHMcSMIXneHrsn-pjnVfEbSZze", dppPdfs:[], dppVideos:[]},
    {num:12, title:"Part 12", videoId:"1vnoGoXMEEf9NZnmZFRA48ZoSl6K2rkg2", notesId:"1B6NU_C-jdQYbjzVVAxgwg51txXOtR87H", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[
    {title:"IP Subnetting — DPP 01", id:"16OBgWt0JY3Y9AEQZ6g-NakPD0TK2CVpP"},
    {title:"IP Subnetting — DPP 01 Discussion Notes", id:"1_fp-HvFtXll0dLECni1UJc0Vw5NlFFS3"},
  ], dppVideos:["157Fz6c88E64CP_I4RAtKDTxBCbMN425v"] },
  { code:"CH-02", name:"Flow Control Methods", lectures:[
    {num:1, title:"Part 01", videoId:"1wItx2N_fIZDkQ-Qk0IHBL0FP7TgNLaek", notesId:"1AA7ZXWq8dFiaD0hnfCPKHMfLW30uTaSf", dppPdfs:[], dppVideos:[]},
    {num:2, title:"Part 02", videoId:"1BJN1oK7psSQ_jb16PLjrsI2XsmGaWLAh", notesId:"1DdogN49Bcamll0g-hi8gXvJKWI-4zea0", dppPdfs:[], dppVideos:[]},
    {num:3, title:"Part 03", videoId:"135-m79FS0sXn8uqL5Bg0oH2WTwr0R80R", notesId:"1TWVjV1jqzpgmSVSxE4nDeEFYKaEz9yKn", dppPdfs:[], dppVideos:[]},
    {num:4, title:"Part 04", videoId:"1P20PcLyVZ_q8n86tcYoxy6fIc4DIl19O", notesId:"1LZgvTczllOqQD9-lGuBbUtjGhmXMvhGA", dppPdfs:[], dppVideos:[]},
    {num:5, title:"Part 05", videoId:"1Dvamc27LyvUdrpPoOua1_b3VqhlKmLZc", notesId:"1aFjrz2mwNcViHiZOjJ7Nj-TYMgrymI6m", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[], dppVideos:[] },
  { code:"CH-03", name:"Error Control Methods", lectures:[
    {num:1, title:"Error Control Methods One Shot", videoId:"1yJ_dhpwnukWuP39qBIVU_hc6saigIHzG", notesId:"11Nge30_EXJdeYjlnvW9Yw7KpmZsfomvV", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[
    {title:"Error Control Methods — DPP 01", id:"1YYaMoGIsIMRIws9asvsLnT_w-PP34ZRO"},
    {title:"Error Control Methods — DPP 01 Discussion Notes", id:"1YpMCNeS_7avtonCEmaOwF6AqygUhQ0l-"},
  ], dppVideos:["1rHNYUuVeF4lSV2jvE_YEk8zmCCEJpUR4"] },
  { code:"CH-04", name:"ISO-OSI Stack", lectures:[
    {num:1, title:"Part 01", videoId:"1nfIMZZpiudWnej66oeszeA8EKLKGoZbu", notesId:"1oV2BIBVbwBWdBeyCNg7xnVyls4nbWvl3", dppPdfs:[], dppVideos:[]},
    {num:2, title:"Part 02", videoId:"1y9KdhDKJ2ba-jNKCnKw7FQq58WEcVkZw", notesId:"1rehT8t78xbzJ2yoElScKrnCEDSMrSmQx", dppPdfs:[], dppVideos:[]},
    {num:3, title:"Part 03", videoId:"139nqA7aBJNH9v-rOAKMJYZxwBmvGNbVU", notesId:"11NPWe-tBor4Y94VgQMjL5D4k6tOxnIYP", dppPdfs:[], dppVideos:[]},
    {num:4, title:"Part 04", videoId:"1t33hVq_1YVX45uw4AGg_FtATDJo4YrV9", notesId:"1JLJYpDCa1_Rd8vQVLuFWABzXHa2vLtHs", dppPdfs:[], dppVideos:[]},
    {num:5, title:"Part 05", videoId:"1JWpQYOQqw7rM3xiHNL3UR1VVe3sN7tz4", notesId:"1SG1tNKexL4ZhYq8GSFOZC-mk2gE55X-Q", dppPdfs:[], dppVideos:[]},
    {num:6, title:"Part 06", videoId:"1CrRBfa6lWDCzPyPK6hI1uz1NFJgKHuEw", notesId:"1LmhqvOemrENrvAwHrUHhf2ljFqmG3Q7l", dppPdfs:[], dppVideos:[]},
    {num:7, title:"Part 07 (Extra Recorded)", videoId:"1WGWFmuPRDEqdUb1zI_ayb_O6B_brNRs0", notesId:"16pJOz9P8T_4aA49rrp6dSb5ZnKEo4qN4", dppPdfs:[], dppVideos:[]},
    {num:8, title:"Part 08", videoId:"1QgAbeZWIa0izzI5Sy90tpRRDbw4KmV6W", notesId:"11kiCYkSH9ldM2FMJuvJIEdgZXwrIJmnP", dppPdfs:[], dppVideos:[]},
    {num:9, title:"Part 09", videoId:"1d5oCpIyxSXuZBFzEy6wnSP-aD4_6Jt4g", notesId:"10oyicr2BHMqpAkdZLIP7e79KhoPB1FPB", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[
    {title:"ISO-OSI Stack — DPP 01", id:"1vDY2NK0H8AA743DAxPWjaDfgWdRYNyvG"},
    {title:"ISO-OSI Stack — DPP 01 Discussion Notes", id:"1SyxzZwN96r8izqkW6YSEKfbhDEKnYSjz"},
    {title:"ISO-OSI Stack — DPP 02", id:"1VL5rrTwoV3I8ni5wuJ1KTE7fNn7OJCZ1"},
    {title:"ISO-OSI Stack — DPP 02 Discussion Notes", id:"1zqETY8ngOwcfXrIHPjuW1r68KUAy4YPe"},
  ], dppVideos:["18k4_8bpsPUYWFZpNkYWDJHQs0BWLC7Li","1ox6dEWDaBJqHhu5J6xSadLsPKqLS8coZ"] },
  { code:"CH-05", name:"Routing", lectures:[
    {num:1, title:"Routing Part 01", videoId:"1vaXnss7s5FEU8Ut09YkO_Lb6iCuzLR6x", notesId:"1wqs3AY1nBD1yAgGcGs_HYGiqRMyzXSTI", dppPdfs:[], dppVideos:[]},
    {num:2, title:"Routing Part 02", videoId:"1019MtnaOBYXjYK6BNxWXN2rHaHepyvcN", notesId:"1C8h7UiidcKOliZURMlP8Sbv55MhdHh_B", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[
    {title:"Routing — DPP 01", id:"1BOqxSI-1hZCOzOv3puf5R8Id3p2F5Wtm"},
    {title:"Routing — DPP 01 Discussion Notes", id:"1URC4k-wQObsqjZBqHn0ZV7KU8mIujt-G"},
  ], dppVideos:["1GgNtOq5vOwrX3IhpQmxUCtDe7Mog6BdM"] },
  { code:"CH-06", name:"TCP and UDP", lectures:[
    {num:1, title:"TCP and UDP Part 01", videoId:"1mz-VTZbYo7XwzTgdDodJsejVYSojBO8k", notesId:"1GBW6NmJbzJyN72Zv5d6aYjHwLxzD-gUR", dppPdfs:[], dppVideos:[]},
    {num:2, title:"TCP and UDP Part 02", videoId:"1r8ZqqNER3ZHTqFMM3y-ynad6rh1NjYhu", notesId:"1Q3DbqWCtqK1tiSKJK7X63QtzcZCBDmWU", dppPdfs:[], dppVideos:[]},
    {num:3, title:"TCP and UDP Part 03", videoId:"17xwZLd3n-62i8oWWFRYjG7wklK8URKm5", notesId:"10hvxLlXxW0YKcL1lVvYujhN2r_B1iVqy", dppPdfs:[], dppVideos:[]},
    {num:4, title:"TCP and UDP Part 04", videoId:"1jnudl-EA1O_KpTdC_B-AZ2ibA8DdmPf3", notesId:"1dcuxuzNGLvmdSifrhjKYQxu2rrSn4Bgd", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[
    {title:"TCP and UDP — DPP 01", id:"1X3aEGMxjCX_YxHYL3neiSOarPlelwSRB"},
    {title:"TCP and UDP — DPP 01 Discussion Notes", id:"1Bwzs7ragyRKFV34eQlLCfzYDWCDJ_ZCJ"},
  ], dppVideos:["1gwywDPJ0dOl59Q9A_HxscFfTbQOCj4QR"] },
  { code:"CH-07", name:"Hardware & Networking Devices", lectures:[
    {num:1, title:"Part 01", videoId:"14XjslsuwEm-Wh7-L0HlFzraRgh0m2f-N", notesId:"14vFBC9RUsfKs9oHpfLKmWptI91sMsIiv", dppPdfs:[], dppVideos:[]},
    {num:2, title:"Part 02", videoId:"1_ou7ZbNHwiINourNEKcFYKMADOXIsVCB", notesId:"1W2ryVIJBQU4V1i5owDNes2QqhIcUHp1k", dppPdfs:[], dppVideos:[]},
    {num:3, title:"Part 03", videoId:"1bKCBhjgv1au7HCwhaeQmPWlhmS9_9_uW", notesId:"1gW5_GN7FDjgBZvqiHzve30gdIT-Bl-Co", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[], dppVideos:[] },
  { code:"CH-08", name:"Application Layer Protocols", lectures:[
    {num:1, title:"Part 01", videoId:"1WdIUuZfINX3Nw66S4lEa0-04q98ssLIS", notesId:"1XzdMha_wc1gq-EWgdcMM5_43KKjm8R0i", dppPdfs:[], dppVideos:[]},
    {num:2, title:"Part 02", videoId:"1icYsBT-jhLl5wmhdIs8sRsihGHqijoDX", notesId:"1vho9DseSmYOhd_M7OxrktxzjbiYRzifd", dppPdfs:[], dppVideos:[]},
    {num:3, title:"Part 03", videoId:"1NgY-m2uL0nker5NN5VpN-rMdkUPwxlDK", notesId:"1Xqs4qfHIKrLts3t87bsuGyIe_Fs0ht7L", dppPdfs:[], dppVideos:[]},
    {num:4, title:"Part 04", videoId:"1q2DoYrePrqE57LDXLDTL07FHgyAHgQJ0", notesId:"1ij8OIfOaMZ6iDr8LaeS9O8v_WSEFkP1J", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[
    {title:"Application Layer — DPP 01", id:"1dX0CFeRV5J5Z06ky_l8jOrhteTqqaAKz"},
    {title:"Application Layer — DPP 01 Discussion Notes", id:"1dc9F7Wsl8lNEr27f-RwEaoZ4xR1a0jk5"},
  ], dppVideos:["1OfcYXU6k5c2gUkL9C33zGiZyqTCd7MGP"] },
  { code:"PYQ", name:"PYQ - Computer Networks", lectures:[
    {num:1, title:"PYQ Part 01", videoId:"1E1OJT0I7QJirzbIEtkaGbtTWDD5guo-0", notesId:"1n0VjcoQrD4ztWKVqK0cF4mSg03EaD9Ag", dppPdfs:[], dppVideos:[]},
    {num:2, title:"PYQ Part 02", videoId:"18tYyHApKMrj2MLgwCKw5h9d6Zt_CBJvi", notesId:"1NfAwsYHSPMi6ry_j0YoppCAMHu8rPGQh", dppPdfs:[], dppVideos:[]},
    {num:3, title:"PYQ Part 03", videoId:"1A142sMT056Fj1LTxWR8iGck29gil7wHa", notesId:"1txWP3VB9T8Ba6_upIhzrhD5aRP5Mq5P8", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[], dppVideos:[] },
];}

function getDSChapters() { return [
  { code:"CH-01", name:"Array", lectures:[
    {num:1, title:"Array Part 01", videoId:"1iZh3Jmk1KyUSU--HUaINR_dkUp9GaYec", notesId:"1Kl3dk_435lwqdIoW3cXAO2P2O0-RPSxY", dppPdfs:[], dppVideos:[]},
    {num:2, title:"Array Part 02", videoId:"1zx5R92rW1FikjsTjYewZ3eJb4iSHULLo", notesId:"1geeAuo76dsnr4-GBT6uuosM9aC_Ndpb5", dppPdfs:[], dppVideos:[]},
    {num:3, title:"Array Part 03", videoId:"1NMyahwOExASrqmbolrtuZyjY7Mg7u_Xo", notesId:"19P5PgNj77neGN74Kv08369_CCnXXbCEG", dppPdfs:[], dppVideos:[]},
    {num:4, title:"Array Part 04", videoId:"1XQa2_iziX46982Cq_cdD-ILdmrxZjpLr", notesId:"1EYwVmGnLaem7XiLUxxZo7DuSj_rDsLiy", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[
    {title:"Array — DPP 01", id:"1E8aVD2Cfzf5J-63nQtQNrqprKl-rrlsd"},
    {title:"Array — DPP 01 Discussion Notes", id:"1a8zIKdJUZzOqQk7f_4N7dB6Lr0wv5NCr"},
  ], dppVideos:["1I-ZUQEsoEzzvPz6bwxtemwy014WHfcbs"] },
  { code:"CH-02", name:"Stack", lectures:[
    {num:1, title:"Stack Part 01", videoId:"17UpgpD6rxKXE7CdAqcTtXUXKjYmxdDIg", notesId:"1oZDvToibJ4B8HHGq4x6RwyYJAMD9FOC1", dppPdfs:[], dppVideos:[]},
    {num:2, title:"Stack Part 02", videoId:"1or0zlIVNIMhBUI2U7bPqhLjlaslGv3zu", notesId:"1FbMS8NR5vxpdh5skQQNW-MD0TUqTU6Wl", dppPdfs:[], dppVideos:[]},
    {num:3, title:"Stack Part 03", videoId:"1iRv32nnVcx1QHbpiftP5hcx7dhZU8ETZ", notesId:"1o4uPlLsjbdWrHhil8t02VmejJIOVauYa", dppPdfs:[], dppVideos:[]},
    {num:4, title:"Stack Part 04", videoId:"13O5vrB0ufrCrflN5gCcZWxaMYNLDgNGC", notesId:"1uJeQytiD8ZSnb1IIrCDn5_hITl2R3luZ", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[], dppVideos:[] },
  { code:"CH-03", name:"Queue", lectures:[
    {num:1, title:"Queue Part 01", videoId:"1fv6n_RXZ8vZAM7QuFLmBpYuRHA84viXQ", notesId:"1gunLsynCZU1X9ikZhTggLqUJEShDMCvK", dppPdfs:[], dppVideos:[]},
    {num:2, title:"Queue Part 02", videoId:"1OYd5SMYoAy7uJitRmSQvk5h4TgqxVFMK", notesId:"1FzamCCmpooCHrqM3L875ce0_Q0pwt_fJ", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[
    {title:"Stack and Queue — DPP 01", id:"1LjqF4gPO_iJ4b6ul1N0YvZB6j188OtNE"},
    {title:"Stack and Queue — DPP 01 Discussion Notes", id:"1VSKE4xK2Jz1ty7tMly-_MspA5smmLnGO"},
  ], dppVideos:["17XQDVyjmkiQc0pFdn7syPtkii_ACDkbb"] },
  { code:"CH-04", name:"Linked List", lectures:[
    {num:1, title:"Linked List Part 01", videoId:"1_o5EehfnkmhgeRYFB3PGhrjXOWWK3Mov", notesId:"1UvP7rlHXXLKmBIgaBoD2omd6CwoRK2zh", dppPdfs:[], dppVideos:[]},
    {num:2, title:"Linked List Part 02", videoId:"1TcKBI2UgYIyj5I1QpmCDFnpz8MCQqQ7m", notesId:"1k9togadwoSXrgDj7vlOEBbLVRkjpdmQf", dppPdfs:[], dppVideos:[]},
    {num:3, title:"Linked List Part 03", videoId:"1VGXK_4nOGlJxI-YIkkL-ds6fY3OTMCIh", notesId:"10SBEAcpM544mhUYooedoZznHEKs3_v-W", dppPdfs:[], dppVideos:[]},
    {num:4, title:"Linked List Part 04", videoId:"1wH_ovGjqJgwrqkrandoogjgoAz02kfRn", notesId:"1uWe0t1YGqtz5s6s5-zNYaan7pYP-7sLp", dppPdfs:[], dppVideos:[]},
    {num:5, title:"Linked List Part 05", videoId:"1g32AJFBsipeKu_pQrkVvy3uHCyzmsMLY", notesId:"1XJhuBuraPyK6cu2IITGZGlHVIWD2Cyua", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[
    {title:"Linked List — DPP 01 Discussion Notes", id:"1gJs9hltNgkFJcwHGnWreysF6BhxFx3LF"},
  ], dppVideos:["15Eb1KoCS_NZd_vrmf6JTq7YKewR-FfPr"] },
  { code:"CH-05", name:"Tree", lectures:[
    {num:1, title:"Tree Part 01 (Recorded)", videoId:"13hT0qAXZe-DvSv0kqmuLuwZowHlJw84U", notesId:"1UPoz_NiJqG8ytgnsd7RLUEOsKmCwHxbC", dppPdfs:[], dppVideos:[]},
    {num:2, title:"Tree Part 02", videoId:"1KbeeYWxgPZ0pKktGwIlrQ7ezSC9OkHkW", notesId:"1_5HNSn4Z_zJ1dvlSdqkFnAgQ3rjcmoXe", dppPdfs:[], dppVideos:[]},
    {num:3, title:"Tree Part 03", videoId:"149gfLERTNpNuxy_94oDy80QwmwQiDFIy", notesId:"1c7lAlF7DmtoUow6BrkNgH-6tZNKioxQ6", dppPdfs:[], dppVideos:[]},
    {num:4, title:"Tree Part 04", videoId:"1AP7m8eBkOpgn2B0GBEgvQ2inXZ_Hho1u", notesId:"10-2nowzkh49RLNCKam-Ol3BgylGlMWHp", dppPdfs:[], dppVideos:[]},
    {num:5, title:"Tree Part 05", videoId:"1WkOoEsBr4U7H1QuY2bLhWX2xVnI7yTu_", notesId:"1K6WA0dIUWEB7-YQNWLWJzegVUeD2X5Ry", dppPdfs:[], dppVideos:[]},
    {num:6, title:"Tree Part 06", videoId:"1_VEDjrMHPdx8gEhZCRvnxNphMMwBJBrA", notesId:"1WGsFaf8VapB-KFDkorKTi0XHJPPhsjxb", dppPdfs:[], dppVideos:[]},
    {num:7, title:"Tree Part 07", videoId:"1vqa-SBjABvqYsRqGW4j-7rnfgFphtTAZ", notesId:"1TemckO-C7IYWxa_Fm0hYP2fShmTFx4l8", dppPdfs:[], dppVideos:[]},
    {num:8, title:"Tree Part 08", videoId:"1oxjzpTNqLSKx3TFidMug9ZG7qPdD5w4l", notesId:"1kcEfa4HiImSl0Udk64RzaJ2c8n-PWkSL", dppPdfs:[], dppVideos:[]},
    {num:9, title:"Tree Part 09", videoId:"1gbagU7C983-j5BQ7nzcI2STCWHXvhN4Z", notesId:"1YWgbZJr7ejmbC9slViPkRWweDGUV-es1", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[
    {title:"Tree — DPP 01 Discussion Notes", id:"1A-LXEJI7sd-vvPsS7NT_knC66l5QwEe7"},
    {title:"Tree — DPP 02 Discussion Notes", id:"1yuxxAMz51g32rEnffbxqapMggFLw8hpb"},
  ], dppVideos:["1gwhA1L62mRxvL9b-tkDcI6zZbbWzhuK6","1NFABepdo4gv9zCqgfN01e4iC5f7BjIA8"] },
  { code:"CH-06", name:"Graph and Hashing", lectures:[
    {num:1, title:"Graph and Hashing Part 01", videoId:"1Uu3FylZqcHr7G0GjAsoYuHCcjQAoBvMZ", notesId:"1MytKQNuQMoNh-Z9v_lPO-Bkqu9J0zwz0", dppPdfs:[], dppVideos:[]},
    {num:2, title:"Graph and Hashing Part 02", videoId:"1wIRQhva2M12lW6HIx2u96_dU5o37Q67O", notesId:"1V56w2vIjctImoZ9Ao2nZzPOycogJr-N0", dppPdfs:[], dppVideos:[]},
    {num:3, title:"Graph and Hashing Part 03 (Rescheduled)", videoId:"1PlgDzPSJ8fZU3NoPvfrDszinx5OxOj2p", notesId:"1DzXxdzBsUBQ0kbt2BtaQ_GQQCtg92sFg", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[
    {title:"Graph and Hashing — DPP 01 Discussion Notes", id:"1A0VyJp4tXe2pKLxKLHjznUaRHSgmYyaB"},
  ], dppVideos:["1R7ZnY2y68r1eEiq1uwHr5POaCkxlKs0U"] },
];}

function getAlgoChapters() { return [
  { code:"CH-01", name:"Analysis of Algorithms", lectures:[
    {num:1, title:"Part 01", videoId:"1t5S1lytTz55IXs7E-SkLIzPN141s_uhK", notesId:"1oKuNUxvAB-xyPePhYiylnceYjYqlQ-L2", dppPdfs:[], dppVideos:[]},
    {num:2, title:"Part 02", videoId:"1wh5BcjnxfBesnle1ekMmbDq0xNWE2XCU", notesId:"1Lxwj6Vj4JpWv0XVJKaLz_3u2K2qFr25W", dppPdfs:[], dppVideos:[]},
    {num:3, title:"Part 03", videoId:"1IfrID81IS0sSZLWkY1QUBfK0fIB_FnMi", notesId:"1LMAi_RBdBtujsUMeWGd8G0JPSeA9iMvM", dppPdfs:[], dppVideos:[]},
    {num:4, title:"Part 04", videoId:"1_FAxlMauNzu5XYGcQKpDD9QKvkRWyVsm", notesId:"1eioPBDD0-vPCdxGtIY4JGR9pCeNts44a", dppPdfs:[], dppVideos:[]},
    {num:5, title:"Part 05", videoId:"1t16rF9gS8JFMDK2ahT8VwnCgAaz3PRtg", notesId:"1kpTR6wJWnV8Y-DTbpWKvSRCIgQ6SLNKy", dppPdfs:[], dppVideos:[]},
    {num:6, title:"Part 06", videoId:"1Xu7UId5OiTNGfxupOTtfHA2_w_bdC8hg", notesId:"1wVPKB7G_q2I5cuBPUAAIp6PKgSh9p_SI", dppPdfs:[], dppVideos:[]},
    {num:7, title:"Part 07", videoId:"1N8D5nS2gpTEPxvGhQ6eP7nviX9G8d-Vi", notesId:"1IlrCOQ0UqlLsvDdA66K7VJh8EkjfvM4E", dppPdfs:[], dppVideos:[]},
    {num:8, title:"Part 08", videoId:"18KB1SdXIg3UJsvkPkJxsSYFPAXxnV-yZ", notesId:"14B1xcv_wCGaFO9GeuUW-QWnUpAWNoyxk", dppPdfs:[], dppVideos:[]},
    {num:9, title:"Part 09", videoId:"1TQK0d_dAuKWvizL5gFFj6R3WvbbJxPju", notesId:"1Z8VnCJwoWvsCOpZZmPdSWNFqgyfFXFvw", dppPdfs:[], dppVideos:[]},
    {num:10, title:"Part 10", videoId:"16wiqclZHNlzsmBin4bmLfKJj299gJT4c", notesId:"1belo8ExNnURVLuEReBx5SpJclSZM5IzP", dppPdfs:[], dppVideos:[]},
    {num:11, title:"Part 11 (Rescheduled)", videoId:"1JBHrhJPsXdrdYF2quJo2NEd76Ryn85-h", notesId:"1GzfxJiJhzg2WeeX5T9uHVGRhNaXIOsaE", dppPdfs:[], dppVideos:[]},
    {num:12, title:"Part 12", videoId:"1JzpQ647zj9cXcemlpimN-goPE4pZJ1E5", notesId:"1_zVcMG0cKkg5KGty6KwPAcl85NhnX8Di", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[
    {title:"Algorithms — DPP 01", id:"1kMVM8sEDsTVuNwjmaTpqbCASmiyAOyPT"},
    {title:"Algorithms — DPP 01 Discussion Notes", id:"1D8ocHbczCnJEj6BcYXDSKwuP_VEyyJV5"},
    {title:"Algorithms — DPP 02", id:"17HKzcWq3__9WtuKfg0ddnt2XW8KKEW9n"},
    {title:"Algorithms — DPP 02 Discussion Notes", id:"15ihggy9uWeFHLBZnwKKw9GAhZH2nM3up"},
  ], dppVideos:["1DRZijKthjEL_cOVdIZKWz-qxFRzB192O","14hpVqc5WGfsB-bsLQ54bOledRg6M1V1m"] },
  { code:"CH-02", name:"Sorting Algorithms", lectures:[
    {num:1, title:"Sorting Part 01", videoId:"1zkz5LKHNUuiLSTHNKpg5TuZgr8RrWiJY", notesId:"1SbRprhTwbCrkfqk95yajoRSGff4RMpRB", dppPdfs:[], dppVideos:[]},
    {num:2, title:"Sorting Part 02", videoId:"15D1DXC0wGj_rmjOEK-UFRAOdDjyG5ZP6", notesId:"1aqD04GLbLzX_Q3YCovh7xLl7A4dUss1e", dppPdfs:[], dppVideos:[]},
    {num:3, title:"Sorting Part 03", videoId:"1IhfRoYWYq4Z5Yx-9oK1LnTunt1GeF3OF", notesId:"1V-hfht_OlEi_trjuwN3_waNeFEvF3Abt", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[
    {title:"Sorting Algorithms — DPP 01 Discussion Notes", id:"1t7ZUyZsZ8vmiVVU5MQ9mXpmBIavqfWBP"},
  ], dppVideos:["1tJUnzcNTxbkuMwpWJXFVk8sRvfdDKVEg"] },
  { code:"CH-03", name:"Divide and Conquer", lectures:[
    {num:1, title:"Part 01", videoId:"1CaZI5wyitT3IcBC4fAqq6nWxOf7hXHol", notesId:"1VUziYSIlkspQX8i3oJKhv7kfkIa5ANlX", dppPdfs:[], dppVideos:[]},
    {num:2, title:"Part 02", videoId:"13fQgSJijATn-9eIpLhgANOLx1Nj8pLW8", notesId:"1DrI4ySJWBxndnFRaiX3YVh3FJJ8dv0At", dppPdfs:[], dppVideos:[]},
    {num:3, title:"Part 03", videoId:"1n1CNdF5ycJHeX7qQXGAOEYqqC_URWnHb", notesId:"19_Fl6hse5AfkoKNU8tb4KDlYrSn5rNZx", dppPdfs:[], dppVideos:[]},
    {num:4, title:"Part 04", videoId:"1h67SxFC78_PRqyZHcPA014pXijqNS9wJ", notesId:"1pu2FOh3N6OxXg2CGj8Og2JBprRT2ss7N", dppPdfs:[], dppVideos:[]},
    {num:5, title:"Part 05", videoId:"1diAmzguK6jgt08zH48wSLRym7KaRRa_W", notesId:"12GvmpN7C5nZfogn2qoIMiUcCVRZ64acR", dppPdfs:[], dppVideos:[]},
    {num:6, title:"Part 06", videoId:"1rExE7A4ArgYs5Nb6lqgpMY-OcplnB2gF", notesId:"17YccUkAnwJ1rzgFxW9A0IyFg2NAKf5qZ", dppPdfs:[], dppVideos:[]},
    {num:7, title:"Part 07 (Rescheduled)", videoId:"1aCERF3juHHqoGRp_FUhiC2c5k92Dp4r7", notesId:"1UIrU2lkU0gHo8w9kfhUh889quhBSo7-N", dppPdfs:[], dppVideos:[]},
    {num:8, title:"Part 08", videoId:"1_KeyjM0VzB9gjvEv-QK_fnohL2TaP4F2", notesId:"1XoX5OhSr22sN-5VAlls5KOeP_h2vxNDp", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[
    {title:"Divide and Conquer — DPP 01", id:"157RJwejIdEVzgGXQwf8HFZoe_EN42peo"},
    {title:"Divide and Conquer — DPP 01 Discussion Notes", id:"1UTdiTfr0w890JXXMOi88rhMd9Js3XzwZ"},
  ], dppVideos:["1Jz06OTOluRqcnI7aAb0MDKHvfx-7mSTv"] },
  { code:"CH-04", name:"Greedy Method", lectures:[
    {num:1, title:"Part 01", videoId:"1JdquhtnFvfKQPGQKLAPyiL75A5CJtAeJ", notesId:"1g4OX0NvraDQUDAc3i2qYF1iUkXhOAkDp", dppPdfs:[], dppVideos:[]},
    {num:2, title:"Part 02", videoId:"16RGp_f4HHI6rC5t_Dj2TkBl0CiEOkA9s", notesId:"1j0WbaQSfdNkO1HD69BBere8ebmfS5V4N", dppPdfs:[], dppVideos:[]},
    {num:3, title:"Part 03", videoId:"1UkCXckDdd6LiIV4slxX-Sm-uf2Ycyhq0", notesId:"1J8Yfx2-uO_kW11UTtXMP6j2x8kZZJfuy", dppPdfs:[], dppVideos:[]},
    {num:4, title:"Part 04", videoId:"1o85trQlxGHXNYeSO3kjgwtrVohRhKM2o", notesId:"1CGbTe5eGx-RdNCJzjGfe3iV2RKqjcHZM", dppPdfs:[], dppVideos:[]},
    {num:5, title:"Part 05", videoId:"12HnomnZQzXRXl1zr9MyNnFPNZdAOAMV6", notesId:"13EczWMSDvqSVZrQPECcri1EAEtOnzLvd", dppPdfs:[], dppVideos:[]},
    {num:6, title:"Part 06", videoId:"11D5eQMJg3sXE1fCC6JCDvsLnJYxc2T8m", notesId:"198C1u9r-VRBZA4wL7rwv-J-Cn7_JjUvm", dppPdfs:[], dppVideos:[]},
    {num:7, title:"Part 07", videoId:"1XV7Gk2q9DBzjKDYRnfsqX88RRSTQHwN5", notesId:"1FehnOtgaRrOtVJ6IgtVCOnZbadpbzNK5", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[
    {title:"Greedy Method — DPP 01", id:"14bijV2A7mOdlwFxSJ_al3BLTursh5EhN"},
    {title:"Greedy Method — DPP 01 Discussion Notes", id:"10bWrEVO7m7dQ0iNu-vUhe5KGr8Dek9le"},
  ], dppVideos:["1X9EwnS2nUrVle2ufiF5A7HxVLIi5m7pX"] },
  { code:"CH-05", name:"Dynamic Programming", lectures:[
    {num:1, title:"DP Part 01", videoId:"1Pr2xIJ8ZQdUS_oIKfeL-wHODOlTRkCZR", notesId:"1MVzF2Vq82_iAci73OZgsLh3z26naVtBY", dppPdfs:[], dppVideos:[]},
    {num:2, title:"DP Part 02", videoId:"1Ya0eP2uLoPnUQePr9S0iGIv5utd8sVN2", notesId:"15HF23DwrnwVGfxMm4qF8aZdoDVR2YYuQ", dppPdfs:[], dppVideos:[]},
    {num:3, title:"DP Part 03", videoId:"1dPlxsbHlsB3ajqWEY-HUXYfxJW7LH-ST", notesId:"1JS8PC-H-aJ5f5_p5VjUEl1i0M2ePTo2u", dppPdfs:[], dppVideos:[]},
    {num:4, title:"DP Part 04", videoId:"19bEDkIJrDrNQ98PwIyxkYdJNkzpP2ttw", notesId:"1BqjgbdZX5augtqfwygvUUwkEprW0Xjhl", dppPdfs:[], dppVideos:[]},
    {num:5, title:"DP Part 05", videoId:"1cqIPLZcnyKukN7dMHq3QufhR2UevdZET", notesId:"12DfxFmEmfhozUf9ybpW_auM4tEdH3sXR", dppPdfs:[], dppVideos:[]},
    {num:6, title:"DP Part 06", videoId:"1cqdTu6YGdyzjRtW9fkdzC5dr4gBqi6pR", notesId:"1ccMWbHk38670xE63nJlhcRSAKDD5dfEq", dppPdfs:[], dppVideos:[]},
    {num:7, title:"DP Part 07", videoId:"1j2aBOqm2nW5vQBYTT9Mniw9_trVe_YHF", notesId:"1GvxaTpH1CUaEhYthhn6AmsugW03BDCqB", dppPdfs:[], dppVideos:[]},
    {num:8, title:"DP Part 08", videoId:"1z53ZN4-F0klTmpojY_HryREn0mk4AaTE", notesId:"1B-ORc5cVppKvma6NplMBJggf4em8Bxf6", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[
    {title:"Dynamic Programming — DPP 01", id:"1-dTBDU_b_e6PxQpzuEVEKi_wlyfOyvvO"},
    {title:"Dynamic Programming — DPP 01 Discussion Notes", id:"1EvXFE8BYedvwQz-gDEZw0PjnQnjJ4xt0"},
  ], dppVideos:["1GRCWMk4NeBTqtgtao3a1I-DA_hdULfOP"] },
  { code:"CH-06", name:"Graph Algorithms", lectures:[
    {num:1, title:"Graph Algorithms Part 01", videoId:"1epUDHOWupfF7eSPWqwHjnYNtag0xJfbV", notesId:"1j4PZBsQCns-j2-r7fvcEnghJIpNYzXF-", dppPdfs:[], dppVideos:[]},
    {num:2, title:"Graph Algorithms Part 02", videoId:"1h6i5JBa9k8J6nYukbzgcL86vGljwsPbj", notesId:"1UQ2lA0ff_Dk5MD8ObQwrJ5sPM4GfEA-_", dppPdfs:[], dppVideos:[]},
    {num:3, title:"Graph Algorithms Part 03", videoId:"1jUMlpTqNFAIE-cJAnIl2NQq7QYu8jLTL", notesId:"1TH-YD6EisVRna2GJM0QFUFk3w7htlk1O", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[], dppVideos:[] },
  { code:"CH-07", name:"Heap Algorithms", lectures:[
    {num:1, title:"Heap Algorithms Part 01", videoId:"1Uf0-_F3U1_LaJ0Gx8WMbudyIYcQAlILv", notesId:"141Z1A3nF-df0_tLiPBE1x-LYecPqBQWi", dppPdfs:[], dppVideos:[]},
    {num:2, title:"Heap Algorithms Part 02", videoId:"1yCfD3c4QgJ__VJ66w47kX0XsP4EkLnDJ", notesId:"1pQGzwS3pWOORi5wZX8tSf4S_5M-x9Jhy", dppPdfs:[], dppVideos:[]},
    {num:3, title:"Heap Algorithms Part 03", videoId:"1D4ij13SZxixYr-S5qTqgIrA_Zz1xVmBw", notesId:"1wJN9KbwBzMs1niLW1ZwgSjt1iYYu8N26", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[
    {title:"Heap Algorithms — DPP 01", id:"1nVqHSvq4of_fBIWjOnPLVjpsL97f-JCV"},
    {title:"Heap Algorithms — DPP 01 Discussion Notes", id:"1zW6X9fozsZWGeRcK9aVGbin_IKfFBhyG"},
  ], dppVideos:["1_kV3AleZi3gX3ui25TSweXkiBQwA2AY7"] },
  { code:"CH-08", name:"Miscellaneous", lectures:[
    {num:1, title:"Miscellaneous Part 01", videoId:"1mkm10kO6d5vXmbWvzkAE47pDqpdEc77J", notesId:"1TGBaFf8Ub7jOWhQtQ9tXQjAWpor6OkuN", dppPdfs:[], dppVideos:[]},
    {num:2, title:"Miscellaneous Part 02", videoId:"1_YRGHtiyPT26paEkXpM6vTwrqikVXXpB", notesId:"17a3zuBPieYG6yo7XVy0uZ5iRBr24KVDS", dppPdfs:[], dppVideos:[]},
    {num:3, title:"Miscellaneous Part 03", videoId:"1SQ4S5Diu_vlmLmR-gKE_cN47_2Ipsrqe", notesId:"1zdW_hNzCnzMynOONbXUn1kA9jCPDYmDi", dppPdfs:[], dppVideos:[]},
    {num:4, title:"Miscellaneous Part 04", videoId:"1AKa9pAcf7TpzDP3l3M0NigAi_OFc8gj6", notesId:"1FqB2XZkYgWuatgzLDgE8KhuI57SJk8UO", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[
    {title:"Miscellaneous — DPP 01", id:"1MS0rdyrVMe1dhpf0sfLyZWwUrA4GoLu6"},
    {title:"Miscellaneous — DPP 01 Discussion Notes", id:"1E5jxO1T_qTjIYgvs4uhcCIjhqE55mmCP"},
  ], dppVideos:["1LYVI1_t6udIkO8XKs6EvyTqD0WtDsSKg"] },
];}

function getDBMSChapters() { return [
  { code:"CH-01", name:"Relational Model & Normal Forms", lectures:[
    {num:1, title:"Part 01", videoId:"1iPBM-1nnwO6BwYBnZKnP5TEf-UX89VFX", notesId:"1Hd3eItyzej_9zeZZCP37rsgDV9Makv8s", dppPdfs:[], dppVideos:[]},
    {num:2, title:"Part 02", videoId:"1wHmKS1qiw0qF1XJacFwZlE5YOtTZLL9W", notesId:"1IdyZcTCUZgoFtt9-uRxk_F-xj8iMEoBm", dppPdfs:[], dppVideos:[]},
    {num:3, title:"Part 03", videoId:"1eRotTmtg6fIXtPx7_oZ0wREuLXY5bJwS", notesId:"1DFbzrVz2z2N1jLdeVbbYboNRf6t0EwJI", dppPdfs:[], dppVideos:[]},
    {num:4, title:"Part 04", videoId:"1TEc05sM58aVL0MSGszqEi2qqsQdW1zgp", notesId:"1KhTfWSCUZeNsuKECMJXJaK5Q9jai3Qtg", dppPdfs:[], dppVideos:[]},
    {num:5, title:"Part 05", videoId:"1y-kkGlUWDkxw8uep5kP8OAv-Xu_XYDp-", notesId:"13Ofks7UFIM6fQ3EUhWpKdWRKUK3Qks9R", dppPdfs:[], dppVideos:[]},
    {num:6, title:"Part 06", videoId:"1cQhFk6FNbbyQ_L6G9vGp4ZzJ68d9com7", notesId:"1721wALkImqZS2Q6DwoZ66pgimvOYmWY7", dppPdfs:[], dppVideos:[]},
    {num:7, title:"Part 07", videoId:"1XXYU0MYT208QVyNdQHjDGkCcskOevbJH", notesId:"1dXebUQ6ILXf9l4oMrrXAHJani_b0p0bN", dppPdfs:[], dppVideos:[]},
    {num:8, title:"Part 08", videoId:"1n8vT-QyCITzYM3HJmzq-pY983-a-bOf6", notesId:"1ej6zEKYipqVKcLsHHQSr9QJDBcZe2Q40", dppPdfs:[], dppVideos:[]},
    {num:9, title:"Part 09", videoId:"1dFIqKt0CSlRljHIKWzm1y3J8LV2f095L", notesId:"1fd9cAAAdcWM0D9vwC1gsOCp9nT9snl8E", dppPdfs:[], dppVideos:[]},
    {num:10, title:"Part 10", videoId:"1XK5G2iupsiqyxXwOo0eMFqRWo60Icrcx", notesId:"1ylVI-ZnxemaLXwwwYL7GGLxqtcrkWBz7", dppPdfs:[], dppVideos:[]},
    {num:11, title:"Part 11", videoId:"1-oH8k5vg-yTX1f-VdYGs4HnXf2iOh7YZ", notesId:"1R3T1C5a2P3I-VNVd3yw01zVymzr5mG_K", dppPdfs:[], dppVideos:[]},
    {num:12, title:"Part 12", videoId:"1h63nyIaCSDVZyvlrYTH-VimLVb5vigF3", notesId:"1uI-eH-BLb0A9fOZLKhCgHp7eZPJSDdBp", dppPdfs:[], dppVideos:[]},
    {num:13, title:"Part 13", videoId:"1e1DTDcgke6aUz01BGdS6yvJq11Pnpi_q", notesId:"13lFDG_6q1abj7vx7xIadmT2X3eCQk6sF", dppPdfs:[], dppVideos:[]},
    {num:14, title:"Part 14", videoId:"1oKcetV1QlV6UQ6M9uXuGnu90dAjqCjDC", notesId:"11bDtGfFvSxLk-3MRapEZqA6yBNsEUrVY", dppPdfs:[], dppVideos:[]},
    {num:15, title:"Part 15", videoId:"1EjoPNEpVGqLUh2gKnc6AY2TgnsgMrizn", notesId:"1wlQPaFZVirZxaJWTq7kRn0_JRDVTkpWr", dppPdfs:[], dppVideos:[]},
    {num:16, title:"Part 16", videoId:"15C0glcIcssyjeJbtBsani5q8r-3fvjks", notesId:"1eqyE3jd4WJnwjZBXiRDv-L8-2EcblyB8", dppPdfs:[], dppVideos:[]},
    {num:17, title:"Part 17", videoId:"1w8xvGWPVs4xlvMDr8q5XHrG2WUKAlwIG", notesId:"1OjTEPgzjyWqbA3ZX0tufIgenn5-WhzT_", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[
    {title:"Relational Model — DPP 01", id:"1lKZ9hqvqfgoKUTtBhjDYN3-1xtXY-lxk"},
    {title:"Relational Model — DPP 01 Discussion Notes", id:"1cf-4a0yTXn168J8-uivEUNoZeEEv5QRq"},
    {title:"Relational Model — DPP 02", id:"12OC_kOSg2RXT_5IE8S7e80JHNuyEOqg6"},
    {title:"Relational Model — DPP 02 Discussion Notes", id:"1K8drxvDNN71B7gSq9PLEbthuA29gRqjK"},
    {title:"Relational Model — DPP 03", id:"1jmcYKdH5x-xRtNdqswWjHDuYbQWMYZje"},
    {title:"Relational Model — DPP 03 Discussion Notes", id:"1lNmdAzv_UdNHs_v5WNkaUIGPJJN_bE3l"},
  ], dppVideos:["12zka1lNIWakBXFZr5kENjvFbla0MALmf","1a1NuyzJCbCor5GWS5XrmN4KcRnUsNE0s","1PnSsMr0QRDbdMM-bu3L7X8S4ezzp0WOE"] },
  { code:"CH-02", name:"Query Languages", lectures:[
    {num:1, title:"Part 01", videoId:"1XsAljaVz_ROXrgdu808jllxUZCGsvVjt", notesId:"1RQBmgSA-PJKPcfZnmslATAZnCCwoWMhC", dppPdfs:[], dppVideos:[]},
    {num:2, title:"Part 02", videoId:"1-7J34kTAlIJgrmu6Rwd34PIjmDZ6NaKZ", notesId:"13oI9ciRQK-yUSu5vWprYcJ3V_GnM2MOp", dppPdfs:[], dppVideos:[]},
    {num:3, title:"Part 03", videoId:"13SiQ-8xwLMwTjjeJ8UM8GB5Slu03UGrt", notesId:"1UaVOpBZjZWLNfZM-5M4sBr0ahFCVVL1l", dppPdfs:[], dppVideos:[]},
    {num:4, title:"Part 04", videoId:"1f6I-Xjhwig84turjvbeqt68kBF7Glk2q", notesId:"1kBowuyOHJDcJf3Ljs0Qp8mosWcnT76Ka", dppPdfs:[], dppVideos:[]},
    {num:5, title:"Part 05", videoId:"1SUz1e4uon_X0LywfMMhPHFUZTDQDP-qY", notesId:"1xcFFohYk5TnpVubBaS8_8A4GNcQg2WQz", dppPdfs:[], dppVideos:[]},
    {num:6, title:"Part 06", videoId:"1bsoZoWXVJVQLUYNWqBeOaGmG2hZzb-L-", notesId:"1H_UB5mPMNTv6GKCi7oXilyCvJINhydvO", dppPdfs:[], dppVideos:[]},
    {num:7, title:"Part 07 (Extra Class)", videoId:"16SwEBq9EqYfmdDQyXdsDe7vWHmbwkX85", notesId:"1RozTYsUKuoVKP_tBdwbFgj2cQOiop3OW", dppPdfs:[], dppVideos:[]},
    {num:8, title:"Part 08", videoId:"1OPa7Kele-aQu_FnwKePuV4REGJCLNyvt", notesId:"1BHNxNMNfFy_JrkBBs_YZLX7QH0Kfedoa", dppPdfs:[], dppVideos:[]},
    {num:9, title:"Part 09", videoId:"1yxwbHhpBVHBBJOHxHJCqQJJRD2QIEEdr", notesId:"12zCoXE9mo3jf8NaK8GJhuPrhGkYSqWZX", dppPdfs:[], dppVideos:[]},
    {num:10, title:"Part 10", videoId:"1JWNC-j1v-LeCLyUTYdVARMAqDYLmHzG3", notesId:"1LZXbYIPTnv6ERUK5ixNBHw_JRoul00-a", dppPdfs:[], dppVideos:[]},
    {num:11, title:"Part 11", videoId:"174v8V5HEtPiKtUorFilyXV2nYY4EdvzC", notesId:"1VhC7ZFWwxDLp4ldKj7G9-6Y3r5r32A3d", dppPdfs:[], dppVideos:[]},
    {num:12, title:"Part 12", videoId:"1SyGQloOWIu44BSojXbPMv4HYdiuCaKOj", notesId:"1YO4z4zMD-k54tJl3yFOOoG0BsaPozm2r", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[
    {title:"Query Languages — DPP 01", id:"1g-FitK30MiPdoWgq1dYPKv-AEdDSeLo2"},
    {title:"Query Languages — DPP 01 Discussion Notes", id:"1huotcErjTqru_uCw8PdabSfXLXRVqOQy"},
    {title:"Query Languages — DPP 02", id:"1PF3RNqYtC5kugGwgUttj9YMba8M3Xuxg"},
    {title:"Query Languages — DPP 02 Discussion Notes", id:"1DRpkQewsU0A3ADV6f6dres-qeCow6sW4"},
    {title:"Query Languages — DPP 03", id:"1qZOfvUYw4uM3itP0_xKUOryMDwa3viDf"},
    {title:"Query Languages — DPP 03 Discussion Notes", id:"1Qx0pLT_qWhy5gDFf_yfmF3x8s8uwpf9q"},
  ], dppVideos:["1nb8LXVWSksFSBiaaL2yw5Fkd8s7TjRGr","1j5ZgEF0qjnQLlJlcVEKFI_pp2XWI6ELS","1DE8xHh-d6LsPq9Yo12G8HzFxPojENluD"] },
  { code:"CH-03", name:"Transaction & Concurrency Control", lectures:[
    {num:1, title:"Part 01", videoId:"1XTMgGdwya_B9WaljhxjEbjLmnJ_Nzwt5", notesId:"1wQ2GECIjC7HsRAc4NmD1HKXvTpjTor71", dppPdfs:[], dppVideos:[]},
    {num:2, title:"Part 02", videoId:"12BkMCPwkUjh8UJE_BDq3y_64VeDodNo7", notesId:"1Voymtl5rYCHcMJW_Mq7Ez_G_EtreuvDo", dppPdfs:[], dppVideos:[]},
    {num:3, title:"Part 03", videoId:"1n82iAe83gUj8PMIqhZqFvOQh_XcVxVRG", notesId:"1ctoIWuL1XkBnbyg9v6ea5WfBdPqwiK3_", dppPdfs:[], dppVideos:[]},
    {num:4, title:"Part 04", videoId:"1P3bq1jIyQ_l0Aik4W0KNvF74nVrV_0xK", notesId:"14aFh9DcylB48rk7dz2O-dQz7ljLmEH6h", dppPdfs:[], dppVideos:[]},
    {num:5, title:"Part 05", videoId:"1JqkeZz1JaF32x8rteTGl-MhN5lF4DVqq", notesId:"1TpIG27lCJTOCQUksBOT_ewyEHP1fs4q7", dppPdfs:[], dppVideos:[]},
    {num:6, title:"Part 06", videoId:"1HNd7DgpA6Zn4Knaa0zeixNbN1F9bo82t", notesId:"1Fo6anlkYK3G8kZf_t79K_YfSZB9VQPDd", dppPdfs:[], dppVideos:[]},
    {num:7, title:"Part 07 (Rescheduled)", videoId:"15Upr8brnSVWRK_fFGdQt7VtztT24Oe5-", notesId:"1IvB86IJfPFfsKy3sHtn43z6Oe-G4B2Ck", dppPdfs:[], dppVideos:[]},
    {num:8, title:"Part 08", videoId:"1CjHzlptVzX3lGeSkwf0NyFAosvOo24Hc", notesId:"1YhD80twgJH3OPxypjumKPNtDeYJXEaWl", dppPdfs:[], dppVideos:[]},
    {num:9, title:"Part 09", videoId:"1Xlj-RsA9MGk9DZ5vx4REPS7oh8uPl2gD", notesId:"1Q0nDLbkM4piXKtWYlAqgDvJbEX3BC60F", dppPdfs:[], dppVideos:[]},
    {num:10, title:"Part 10", videoId:"1puiW50BQ9ouVx8NSbI3pWlikxmq2rSya", notesId:"14VW-iYKZ6k4kncPzo39z-MGYoKQV08Bb", dppPdfs:[], dppVideos:[]},
    {num:11, title:"Part 11 (Rescheduled)", videoId:"1_hlOEP0ewvXJoqwYwYOrvpCPz5lH7eOa", notesId:"1Jew5ONeJsMIxpUgn0_tuf5n8DTN0LIsE", dppPdfs:[], dppVideos:[]},
    {num:12, title:"Part 12 (Rescheduled)", videoId:"1kW3Z3VE0K6JwIyjnYTFNCUIDavetBrhi", notesId:"12UN8s-VHB670672OVtoG5Da5kjlGt8MZ", dppPdfs:[], dppVideos:[]},
    {num:13, title:"Part 13 (Rescheduled)", videoId:"1oTKHw0KEe6jyb6WawG6tXX-1nzC-YHvs", notesId:"1XQI7x6Hod8loObWV_z8GWnT_5zxmY8oz", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[
    {title:"Transaction — DPP 01", id:"1cT7PDUUlszr7ToWO-jDpE6_1AfM5EK9s"},
    {title:"Transaction — DPP 01 Discussion Notes", id:"1WmClMs0gJcQuhy0J7g1O2erSgsO_W6fX"},
    {title:"Transaction — DPP 02", id:"1bLxSh57b2RZvfv_vihW1OK3IOeGIw6Y_"},
    {title:"Transaction — DPP 02 Discussion Notes", id:"1Q79IgTLHzdL1vQHNJcHYr19vBUxdtup5"},
  ], dppVideos:["1RUk6PgpEFBe1EYwEpQxh9QtliQ5RPAbF","1k2cgWLFCIZKmjOTRRS5Cf8tWs7Md3wcZ"] },
  { code:"CH-04", name:"File Organization & Indexing", lectures:[
    {num:1, title:"Part 01 (Rescheduled)", videoId:"1IUn9rPz2pd0nKTBL-aK5hjtCzmEmPZXi", notesId:"1Abi_FccC0VLgQmtQTAnwhHW2fejowjSe", dppPdfs:[], dppVideos:[]},
    {num:2, title:"Part 02 (Rescheduled)", videoId:"1izejYjVjj12lCch0hUahWuf9BRXYrYwz", notesId:"13j4PnFSZAqevx9QPScicISDXdofvnCdZ", dppPdfs:[], dppVideos:[]},
    {num:3, title:"Part 03", videoId:"1_cPQ7VKMXlNUry3t6bo2KMmcQCoryxPU", notesId:"1wD40vziamwsrdoie3eqMB3tZ0H7e2bG4", dppPdfs:[], dppVideos:[]},
    {num:4, title:"Part 04", videoId:"1bRjaStjXIiYdjjj5wznJ0DWBLWMeXSdp", notesId:"1oN-qihxMXJgzrShSg3yj3vtJMs2YtRWz", dppPdfs:[], dppVideos:[]},
    {num:5, title:"Part 05", videoId:"1ejZbVEI1rzDD9EwBdstA5CdYok0i9kxE", notesId:"1WzWZIjA0d4ExXia--2UHigyt2STmoUwW", dppPdfs:[], dppVideos:[]},
    {num:6, title:"Part 06", videoId:"1eQh3z0H1iwVK1MzsSwWlx5IFN5wcZaJ7", notesId:"1UCkvTKaVD76BM5IJZtBuof6q3FlC0hPA", dppPdfs:[], dppVideos:[]},
    {num:7, title:"Part 07 (Rescheduled)", videoId:"1PAHFBBWtemXsp6v8lW1FkJrWNvgyZInI", notesId:"18GHvmAWZzgIXr7xog2db1znAiioGfQzB", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[], dppVideos:[] },
  { code:"CH-05", name:"B Tree & B+ Tree", lectures:[
    {num:1, title:"B Tree Part 01 (Rescheduled)", videoId:"1Mjpj1tsUcMUSb3P-MKvhTVyCGU3CXyGn", notesId:"13DGIX6EBWiVgnEwziTsDPD4eudLQNGFi", dppPdfs:[], dppVideos:[]},
    {num:2, title:"B Tree Part 02", videoId:"1sqPEfwsv08HpqaPGNN0gzsJWqIwnQ-GM", notesId:"12XVWqC12XWCH-RE-eZsMe0LpWBerFOtb", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[
    {title:"B Tree — DPP 01", id:"1Ois5YY-PGp-CBX2Z6CdbrSXwz73h9TUx"},
    {title:"B Tree — DPP 01 Discussion Notes", id:"14ncl2YbFhQHDO7fxEtvTHBGMhJKxdQoB"},
  ], dppVideos:["1FrZGsJqNCxUCdsCYihFlTt99w52z0qeg"] },
  { code:"CH-06", name:"ER Model", lectures:[
    {num:1, title:"ER Model Part 01", videoId:"1aNLrEpAgNfbbfFtNzGXvoR64_cN_t_lh", notesId:"1szDyDmEVU9kiDFTpttDdjhsXW7vf-tI_", dppPdfs:[], dppVideos:[]},
    {num:2, title:"ER Model Part 02", videoId:"1LQlVsoGpENlrE8bxOc93bQNRlT9vmdte", notesId:"1iahR7HMjpodFT_C-0Sb-pmeURNy8yQW9", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[], dppVideos:[] },
  { code:"CH-07", name:"Conversion from ER Model to Relational Model", lectures:[
    {num:1, title:"Part 01 (Rescheduled)", videoId:"15m_ncmCFj7k3Xybkue65aMD97mULXcf8", notesId:"1sJKKG_AsK-Cq1NIKyngIHsqDq4nIl6qi", dppPdfs:[], dppVideos:[]},
    {num:2, title:"Part 02 (Rescheduled)", videoId:"1kOrlGi0jUzhAhS9BSFMnDhKYKM5VudBE", notesId:"1tWHI7ia1PqCWqe168Jwm0U0eKK-QWhrn", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[
    {title:"ER Model Conversion — DPP 01", id:"1LWLffNag8gVAtinGtUT6EpHNiHEfoMeF"},
    {title:"ER Model Conversion — DPP 01 Discussion Notes", id:"1syaB2-f7qHBtCmDfXtYLPgDG0NxijB9l"},
  ], dppVideos:["1pExQTOWcEJVLlZxhfe8jCOFNkiViAv2e"] },
];}

function getCDChapters() { return [
  { code:"CH-01", name:"Introduction", lectures:[
    {num:1, title:"Introduction Part 01", videoId:"1CQ02x9U_PPusmFrviO6pmxlLvOmx7xdr", notesId:"1vTjqvfguKfIT-U7WGpOkJufHvwpz5zVw", dppPdfs:[], dppVideos:[]},
    {num:2, title:"Introduction Part 02", videoId:"1_mNLkswtQXXbyjLgUfJPnMpdBqKCDZet", notesId:"1SG_PvTSn4uqiaH_hSR188uHCXtJROkdh", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[], dppVideos:[] },
  { code:"CH-02", name:"Parsers", lectures:[
    {num:1, title:"Parsers Part 01", videoId:"1k6aNA43ol-q9YVW8tSzZF7s4ne6p-o2j", notesId:"1RHxqCu2ejkmCDTgcG3S9retkHYUJ_RI1", dppPdfs:[], dppVideos:[]},
    {num:2, title:"Parsers Part 02", videoId:"1TlPOEmaMuvjBlImsL1qWKjwGkLqtOpEY", notesId:"1BKQq4WU00d2eyatD9MCUEMS_izRRVuU5", dppPdfs:[], dppVideos:[]},
    {num:3, title:"Parsers Part 03", videoId:"13Znacg08uA0Tlx9ADseu-pNbrFkKGZ1h", notesId:"1Rdr1phKmrp_6s5If2mMEZ6kknlZalx9Y", dppPdfs:[], dppVideos:[]},
    {num:4, title:"Parsers Part 04", videoId:"1VBhFybHXOGQuSYrThDd9O1Ja3Hkhcwm8", notesId:"1G3j1wjfJV3q-zLDf5EORsOxrYsHt86rL", dppPdfs:[], dppVideos:[]},
    {num:5, title:"Parsers Part 05", videoId:"1GkIo5in4OD6gXgWtmT7KitZ1MJr3tMwJ", notesId:"1ZWB9rBDZO9BguGfT0BGBHvOUB_xOkRcR", dppPdfs:[], dppVideos:[]},
    {num:6, title:"Parsers Part 06", videoId:"1EEPZVT2bS0hoHXbhXpA9PCM5JSMUMpTG", notesId:"1ZdJ0YCCCatrrVsWyX7Jmt6kEJiSqs7pA", dppPdfs:[], dppVideos:[]},
    {num:7, title:"Parsers Part 07", videoId:"1Y8BwMAhx-tfrj8bu_BhghJBWzFhynvvt", notesId:"1zVgiYgrTxG3tRhyoiIe0TztwixpNnuwn", dppPdfs:[], dppVideos:[]},
    {num:8, title:"Parsers Part 08", videoId:"1Xm4QQYNo1pdM8uye2_J_VqukDGEbSiML", notesId:"1NLvYPbw84Zc_w7xedSWGL8Gyawr5L4pp", dppPdfs:[], dppVideos:[]},
    {num:9, title:"Parsers Part 09", videoId:"16m4RXEJvxADdgkjCMrvsJCMd4wuVOnS1", notesId:"123eyrneXmsNnrWaofj2hiw7Kf1Iym9kj", dppPdfs:[], dppVideos:[]},
    {num:10, title:"Parsers Part 10", videoId:"16T905onNLqlT5OWPd_XMyApWbnWcbeCP", notesId:"13yCMiNPtnGUpYaGOam188jpwBXqSTMpp", dppPdfs:[], dppVideos:[]},
    {num:11, title:"Parsers Part 11", videoId:"1tbUb_ZqI88KA10i2kPzcUeBuSv82KmFD", notesId:"1AdcBU4jckT7DQN19bf65lrWo2w0gDeYa", dppPdfs:[], dppVideos:[]},
    {num:12, title:"Parsers Part 12", videoId:"1paWCBX2OabBmQ0uP-MihslywrIDnpm-u", notesId:"13KDmjgmKALBqclqdBKr-8ls86TCAq6EM", dppPdfs:[], dppVideos:[]},
    {num:13, title:"Parsers Part 13 (Recorded)", videoId:"1l9reOVJUCvSLHzy8NzRE25ZRRkjrBHZC", notesId:"13Nvi045sQIgokRFAvjvGUNvm794K0Nxf", dppPdfs:[], dppVideos:[]},
    {num:14, title:"Parsers Part 14", videoId:"190YV9N0a0x7P_5t2p8FKm74F9cHvcsL-", notesId:"1B7zLZyEFWIuQGBeNLwYGaYKeN1qLIab-", dppPdfs:[], dppVideos:[]},
    {num:15, title:"Parsers Part 15", videoId:"1DqoDDc8ozkEtQCtsgmUVWb0waKSD-J49", notesId:"1a4zBLSsLYj34IIcWYNY3tdLepHSJr6GN", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[
    {title:"Parsers — DPP 01", id:"1biUqqCOgPwp7NNY1Cxa1t79L2sIFPF50"},
    {title:"Parsers — DPP 01 Discussion Notes", id:"102UiXyYrLnBqWBJaFoGQRrkOMkqEEUG6"},
    {title:"Parsers — DPP 02", id:"1HuoqAeUbLBMaqPU4dH-_3FzDQo2rnXrc"},
    {title:"Parsers — DPP 02 Discussion Notes", id:"11kcV-ZYfCUGHn-HNmzI0uN3wBW_08VR2"},
  ], dppVideos:["1NDt6fzNLEZFxx7yeHzBUhFA_TMBYc0QJ","1lYLZDayreiIqj1568zLOrJjnoEAoGoFj"] },
  { code:"CH-03", name:"Syntax Directed Translation", lectures:[
    {num:1, title:"Part 01 (Recorded)", videoId:"1iPgwNgwjF4cVF0MjpmsAkCX2bXW5nMut", notesId:"1drtu65rvpF879bkYtE0LX-AeO_uve_UW", dppPdfs:[], dppVideos:[]},
    {num:2, title:"Part 02 (Recorded)", videoId:"1w-u59eDiLCQnRUYzFIgOw7lZ-fUINpv-", notesId:"10Hu5b-gEFRqfPli8MrD5y7lAoXxo_iUZ", dppPdfs:[], dppVideos:[]},
    {num:3, title:"Part 03 (Recorded)", videoId:"1ItxIRYx3ko8jfK0KXuPI-J0mXZg6v7Xn", notesId:"15Yq85Kb8TJnzg9ePysLNLruaQnl_yf0Y", dppPdfs:[], dppVideos:[]},
    {num:4, title:"Part 04 (Recorded)", videoId:"1MY5cBupYrTFQnd4qeTif_7zabf-Tionw", notesId:"1_eNBCks9VrYW9Ky4mFjfWuACK854PKpB", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[
    {title:"Syntax Directed Translation — DPP 01", id:"1-kGiTCT6bDECsdAIo3LJRs1Uv_3C21lT"},
    {title:"Syntax Directed Translation — DPP 01 Discussion Notes", id:"1er0aepDC2zHCkXsMgJTOTd7_311d8RnA"},
  ], dppVideos:["1YkzPOG65dS5-Mzurr0zQczL-X0Dw7CEW"] },
  { code:"CH-04", name:"Intermediate Code Generation", lectures:[
    {num:1, title:"Part 01 (Recorded)", videoId:"12j3J4lURjV65P9A1Zy7CW3fAN8yyOeWM", notesId:"1L_SnSLFdZu8qPvrmz4sH62CFgHmPLV0J", dppPdfs:[], dppVideos:[]},
    {num:2, title:"Part 02 (Recorded)", videoId:"1R2iy3gL9qvaC_dPR4a_JkBa0ACKuY80b", notesId:"1N7GDBSJ84E4GW6Isso087eeoJTrVuNB0", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[], dppVideos:[] },
  { code:"CH-05", name:"Runtime Environments", lectures:[
    {num:1, title:"Runtime Environments One Shot (Recorded)", videoId:"1XBCBz50kqWWLCZBy4OZlFEHIiDTqRN1N", notesId:"156F3cKJbmYW9cTyrLlRA3KbnHrdJmBab", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[], dppVideos:[] },
  { code:"CH-06", name:"Code Optimisation", lectures:[
    {num:1, title:"Code Optimisation Part 01 (Recorded)", videoId:"1dZ_TBDGBWf5vKyfiHUBu15EzV2MwHXru", notesId:"13IXJvzHmiuvJX5Le9ZvaIloH2OUq34PL", dppPdfs:[], dppVideos:[]},
    {num:2, title:"Code Optimisation Part 02 (Recorded)", videoId:"1e93ZupSv77KNkAMkLgpV0nXAeKtRZa6-", notesId:"1foTmgXVDSnMjD9NVgXdKHWsiXADb2-R_", dppPdfs:[], dppVideos:[]},
    {num:3, title:"Code Optimisation Part 03 (Recorded)", videoId:"1XGVWL_cbRSL0kHSnjT_opVhWfqsYuTKd", notesId:"1s05VkW2SSqLFMMjYF1EWhDP3PM5dmRjT", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[
    {title:"Code Optimisation — DPP 01", id:"1UDt6tu3nkvhTXd7nNFfA9cFrq2m0uJxS"},
    {title:"Code Optimisation — DPP 01 Discussion Notes", id:"1ub6tKGLDO2krOaVCAFAl6QLXjN9u87pe"},
  ], dppVideos:["1Fizc4rVRl8NPaMxUYzxDlTv48BSQE9-G"] },
  { code:"EXTRA", name:"Live Variable Analysis (Extra)", lectures:[
    {num:1, title:"Live Variable Analysis One Shot (Recorded)", videoId:"1WlsVWftanDeIAQH_k41Y0crWOmfNrH5W", notesId:"1Flm9NTBxLnUd9i6Bbr1MLB0ayen0aoBE", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[], dppVideos:[] },
];}

function getTOCChapters() { return [
  { code:"CH-01", name:"Regular Languages", lectures:[
    {num:1, title:"Part 01", videoId:"1KuTUlRiz3M2QCk_EhWD3Y6v_gaxPkf_5", notesId:"1yI6ysi9irjgyqsCgoVRGHSdDTt-O6d8_", dppPdfs:[], dppVideos:[]},
    {num:2, title:"Part 02", videoId:"1hzCM14vk5BWd_vIW8UwPcWIbBgPaHenn", notesId:"1E0HL4B31JffX0xqv6N03QgtNqDwNyveG", dppPdfs:[], dppVideos:[]},
    {num:3, title:"Part 03", videoId:"1pyV9TqiJDbQrlIR0IZjjESoHJpz8b45S", notesId:"1sl5vwbEJ0t34vcp2RgC_8UvaqViiReQb", dppPdfs:[], dppVideos:[]},
    {num:4, title:"Part 04", videoId:"125F2nrF3SIYhQqLxEUqyKI6kA8AfLqnR", notesId:"1IRF5nmLVEKXD8ScNG8c2tRX3gdYod_uW", dppPdfs:[], dppVideos:[]},
    {num:5, title:"Part 05", videoId:"1whoJnDNvSlwgcIuN-Um38nV-RmDdJW5J", notesId:"1AGD62rTh7kpLjd_JRSKI4pQiF4jRhL1i", dppPdfs:[], dppVideos:[]},
    {num:6, title:"Part 06", videoId:"1iDyTMb8Fx9vGOcr6lrGGxurjZ0umrqE9", notesId:"16PIWq4bns_DrTBL3Pt6Ik1tdrasYnTQ_", dppPdfs:[], dppVideos:[]},
    {num:7, title:"Part 07", videoId:"1scsS4PcOACwSLjGRLsgk0boh5O0_xqbL", notesId:"13OTqIRRe9JkmeNvUK5qLnBy191JOl8gr", dppPdfs:[], dppVideos:[]},
    {num:8, title:"Part 08", videoId:"1yqrc0HvdDkFc2pqj9oGz7zbVh5bZCaY4", notesId:"1zPLRGx37-9d0ZI5EnsDD3NGb_wUmzwYk", dppPdfs:[], dppVideos:[]},
    {num:9, title:"Part 09", videoId:"1EZI1leJOdKBVIV9D5ooEXpuwEVc7SFSe", notesId:"1zteDWbhB9M0de1untx7XMXqj15tWegb7", dppPdfs:[], dppVideos:[]},
    {num:10, title:"Part 10", videoId:"14i4CvxasY-Cn-h2jqjKRS2lvvXnwujc1", notesId:"1z-C4dj94oT0TQcquRmtaCaYXnV-XUaJc", dppPdfs:[], dppVideos:[]},
    {num:11, title:"Part 11", videoId:"1PWu9WvqoT9wNHEdlxKPBvUqZ4hlPY3x7", notesId:"1G2GcB5o5_uP2Z_ajR1gHT_TSVN6pUqeL", dppPdfs:[], dppVideos:[]},
    {num:12, title:"Part 12", videoId:"1xo4Xwy49dWxQedzsb2sbHe7ISsYU5DCZ", notesId:"1i0957xfjWmFpiyYnpTnjXV6t158yI8gr", dppPdfs:[], dppVideos:[]},
    {num:13, title:"Part 13", videoId:"1IYkW_73t6iF12b29JdaR_dovQc9tWKQE", notesId:"18q86F9ciOeWBqYalUkY6eOmPOc4dSBL5", dppPdfs:[], dppVideos:[]},
    {num:14, title:"Part 14", videoId:"1nc_iv9GGdAzB1aRfwuKAQPy5WuhTymNC", notesId:"1lAhKoAWdZMxGf_GOhIgQXkUQsiE51jso", dppPdfs:[], dppVideos:[]},
    {num:15, title:"Part 15", videoId:"1lrZjzabLS-oeZLvZffyQ1ma96dWCQy60", notesId:"13xM55tZTBi9-9gz-OeRL8j2U37xnnct0", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[
    {title:"Regular Languages — DPP 01", id:"1fZS2zibv2jJv2na8OQ0iHsVWpCvJtEOs"},
    {title:"Regular Languages — DPP 01 Discussion Notes", id:"1sXS5eNobp0iRLO1-hzB_XtOxbuPkJhHi"},
  ], dppVideos:["1OLsZ27zAHHNf7ztwP21GoF7_-MFl39I3"] },
  { code:"CH-02", name:"Context Free Languages", lectures:[
    {num:1, title:"Part 01", videoId:"192LMv02FE6K46ZhmHA6Isnu00rglOkah", notesId:"1St8sOcQ4KygsGP9soMqlwDKZmVdyh5zo", dppPdfs:[], dppVideos:[]},
    {num:2, title:"Part 02", videoId:"1UxNXvJHdSai-T_Rq4nqZ4ZsxPNnvAXre", notesId:"1SzOeO8u0r1h0e0A_hLtn5u4KR788AsWI", dppPdfs:[], dppVideos:[]},
    {num:3, title:"Part 03", videoId:"1ZP-NM6Y-fg3wmT9baNAqZFjXfE1RRoHi", notesId:"1pkzpPBpm-3o7yHMBAmC4VFeNaFodx1pN", dppPdfs:[], dppVideos:[]},
    {num:4, title:"Part 04", videoId:"1TcvIVs84t-IWhwC0KhRICjrZU5Q7mjcm", notesId:"1Vb9-U_obJeyeTvk0Xs5QzCcgYOs1IMem", dppPdfs:[], dppVideos:[]},
    {num:5, title:"Part 05", videoId:"17abc165aHARBjYIOO6lpXigHC9MokpEf", notesId:"13gbjbFkKqNAbmIZwYaGFm8FhMql6D72l", dppPdfs:[], dppVideos:[]},
    {num:6, title:"Part 06", videoId:"1x1K-qaBkqNAE-zEghjPn96hwXnWakXIb", notesId:"1YassKepkjRViP-ub1WHy5jLv0HnDW4Rg", dppPdfs:[], dppVideos:[]},
    {num:7, title:"Part 07", videoId:"1vkWJEsIIHCt74P4qvqPK0W4AJN56X4ZQ", notesId:"1fP0oxDDCE53KizCkjA9GDg7KPcdjj-mW", dppPdfs:[], dppVideos:[]},
    {num:8, title:"Part 08", videoId:"1f8CphIfhJ3fCkADCeC3K2SuwpQBLe1Cn", notesId:"1xN4KJJZBca3WYGTkHvYJ34crGgF_uMgu", dppPdfs:[], dppVideos:[]},
    {num:9, title:"Part 09", videoId:"1V4_kKaEoWsD8YQVnPfB3bM6Pa3893owN", notesId:"1oEP4GKE-6jcXhNy4aPxjMhyhOfi7ePOY", dppPdfs:[], dppVideos:[]},
    {num:10, title:"Part 10", videoId:"1YwPKHVSk4JDdstS8XfLs9AEH379s9jbh", notesId:"1J5DynZT5RRWc2HG7gmjox80UXN2e8U-O", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[
    {title:"Context Free Languages — DPP 01", id:"1Yzka0eqtTRxe97Qcve2KNi45tne8FZIW"},
    {title:"Context Free Languages — DPP 01 Discussion Notes", id:"1uZGXwJxALDmSenJldfwkSXWx0DKH-icy"},
  ], dppVideos:["1iKd36b0ASQwlN8PKPsBLYP_L2mn0e7Fa"] },
  { code:"CH-03", name:"Turing Machines", lectures:[
    {num:1, title:"Turing Machines Part 01", videoId:"1aTyOEQ-Fc8he7AGFCYVlMCjXntrhhOP6", notesId:"1ljQ7zQB3AGnclX_Gumc_SMtE-iM6R2m5", dppPdfs:[], dppVideos:[]},
    {num:2, title:"Turing Machines Part 02", videoId:"17wb1GNZlo2WvaSDo5jCY-sk8In6i63a4", notesId:"1zbFdwPKbmT6RdqE4MGkMB8k4WY0U3BBc", dppPdfs:[], dppVideos:[]},
    {num:3, title:"Turing Machines Part 03", videoId:"15rSD3fjY9iUT7u2IOsAiY_I5eTlId3SD", notesId:"1DAn3sRSQcwg4BBiwQiHeOmogyQhUXNpZ", dppPdfs:[], dppVideos:[]},
    {num:4, title:"Turing Machines Part 04", videoId:"1bzXrc3NCHo2TKczkZ8i1TFDAsm8DVmjb", notesId:"1msCTK-yACCWmRNgXPx3Qw6EsN1Xi_naZ", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[
    {title:"Turing Machine — DPP 01", id:"17imPInXHx1U4cND2b4eYhKgU1g_kdl98"},
    {title:"Turing Machine — DPP 01 Discussion Notes", id:"1odTbUz8tHuWhiXWLeKBHLdKil1kFrU85"},
  ], dppVideos:["1jjyJgLZ047IEig4-5TlTsRNhlLTASXDq"] },
];}

function getDLChapters() { return [
  { code:"CH-01", name:"Boolean Theorems and Gates", lectures:[
    {num:1, title:"Part 01", videoId:"1rqg7w_34XBqZ4j_W4t-bEvno780OSFnr", notesId:"1QJ_5Zmb70J4sPj_rSR13sDXaJXT7Zl7Z", dppPdfs:[], dppVideos:[]},
    {num:2, title:"Part 02", videoId:"1wlnQ3a2Ek76ONaWKdv1Rnz3NIDTlhP1F", notesId:"1EpGRMR6VnTL637schE4agWuoip_O6eG0", dppPdfs:[], dppVideos:[]},
    {num:3, title:"Part 03", videoId:"15lM-B-eytlC5jFpg7PrMqllAWk6FtfJz", notesId:"1pI1kQc298SKxgrOv_w3H-y6Fry3q5vUz", dppPdfs:[], dppVideos:[]},
    {num:4, title:"Part 04", videoId:"1L1qInwkMv_nE2SrFSj1jpi8GoyjWIzAJ", notesId:"1VARHoAq4Z-0Ptv37OYOyXdXRyeC1NsmC", dppPdfs:[], dppVideos:[]},
    {num:5, title:"Part 05", videoId:"18jQGs8RSTS3nN8KC1alRpvds8kHIRrd-", notesId:"1UtR4X6y5K9QXjr0p0Ey965bOOPQVO6gn", dppPdfs:[], dppVideos:[]},
    {num:6, title:"Part 06", videoId:"1F2FeA6V9EL2TVoMkIxyZxzbUA0GC1GHx", notesId:"1MUaFcM9vOIo7t6bGHZIkU1GLtszfcuby", dppPdfs:[], dppVideos:[]},
    {num:7, title:"Part 07", videoId:"1KIO4t3A2F4K9534__hOvUuERFlpABP3_", notesId:"1sB5bBVfNS-vaW8OpUnZMhUmjEXzednOs", dppPdfs:[], dppVideos:[]},
    {num:8, title:"Part 08", videoId:"1lUadzY86ZsseXrRtP_bJf8dLv08c-7ob", notesId:"1eCx4Au9TYDQGa4mw7lNHg1HM5B8-GoVD", dppPdfs:[], dppVideos:[]},
    {num:9, title:"Part 09", videoId:"1_HSquQ-bbheVQ8NvV31oKDMWfSVQfcK1", notesId:"1rmiuvugFeJ_3xdTlno7LmBmDN1V1BZAx", dppPdfs:[], dppVideos:[]},
    {num:10, title:"Part 10", videoId:"156JvL2nteVx8B86jD8yQRI7jKnsB5Wat", notesId:"1uYmikdX6oAyPN0HKYoTIaXaEkWh2usOo", dppPdfs:[], dppVideos:[]},
    {num:11, title:"Part 11", videoId:"1NKq3qMimZR_3MpHnU9vu4qIuoaIADlkZ", notesId:"1mfg07IneJMjg6GbtUdN-dqipnQE1Hz7x", dppPdfs:[], dppVideos:[]},
    {num:12, title:"Part 12", videoId:"1qd7NtnYSuawnS9hBs7J-ON7zk1r4v03L", notesId:"1uCRyJllz9tdVk912cfi1trhoPE8cBB1l", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[
    {title:"Boolean Theorems — DPP 01 Discussion Notes", id:"1mWucDcfC_oIJtLx5PKOjAUYcprBzGNmg"},
  ], dppVideos:["127VWnBLOi_s4LyXG1VUZsWWZd4Tc5zTy"] },
  { code:"CH-02", name:"Combinational Circuit", lectures:[
    {num:1, title:"Part 01", videoId:"1S8F-o9SXFf4P4xDqq9DzaNEejiGatNew", notesId:"1-Cow7_kRpwaYy5VWSTcN_-wSvF8fUPRt", dppPdfs:[], dppVideos:[]},
    {num:2, title:"Part 02", videoId:"1KmKck1s16411KC12ObCvjtf6LkzoivEs", notesId:"19DmNXSGaYQcNdu2v8D1SNo6oNVmWlgrd", dppPdfs:[], dppVideos:[]},
    {num:3, title:"Part 03 (Rescheduled)", videoId:"1VZrq4KTEcxgx0NMa9uS4kAh_N9rSPWnd", notesId:"1QP6FYGEvn4_v5omutCcXE_cnUfUWHhsL", dppPdfs:[], dppVideos:[]},
    {num:4, title:"Part 04", videoId:"12uwn-Zt0poEGPfhEG0XWG5YIl1i-IwjC", notesId:"1KllHozqQuAVTGlAq_pi-6V4jwCOUqTiE", dppPdfs:[], dppVideos:[]},
    {num:5, title:"Part 05", videoId:"1KQTK0Aeir29tZ8WY50mMuPPzIo7CmJRG", notesId:"11bhdV7JBoOWhnAl6ltYDOf2-dXpmefmB", dppPdfs:[], dppVideos:[]},
    {num:6, title:"Part 06", videoId:"14dj6bSSpU1oR9Zs6xSHUwQV9tiemJ1ln", notesId:"1sd3u9ESecGk7Ayd1PC0m7Ms4a4asoc-n", dppPdfs:[], dppVideos:[]},
    {num:7, title:"Part 07", videoId:"1GgtFZTKJ6hZjbWQFvku0_as7qrnsnS_x", notesId:"1vwJWjOgzcsyaAcMOf8WSM4y0XDp-y1eP", dppPdfs:[], dppVideos:[]},
    {num:8, title:"Part 08", videoId:"1LIMx0nKhFKuXz0UYEk7o7YvqJPBtbj1l", notesId:"1BwEfB_B5l1To7aHo5lg1X2HzaV6B-p2O", dppPdfs:[], dppVideos:[]},
    {num:9, title:"Part 09", videoId:"1mYoDt92paTXOlXsmP9rRP666HatBK8MV", notesId:"1vsOW0Y_-S6TirKqWN5VetyBaDfrVijHd", dppPdfs:[], dppVideos:[]},
    {num:10, title:"Part 10", videoId:"1ZMqnsuQN85BQMnvXfK05HUrtoaXOdo3j", notesId:"13xuR2SFHFRGLQvT8LSnw5kE3n0AwUOJe", dppPdfs:[], dppVideos:[]},
    {num:11, title:"Part 11", videoId:"1X8eKhOrzi3tDhcnZgBt5uXgUshLYdMsk", notesId:"1IfVqTgshIYRtVNjmoySh-UOZAfnREvqE", dppPdfs:[], dppVideos:[]},
    {num:12, title:"Part 12", videoId:"1QRff4_85QoZDV86dpw1OVqzi__g53qAC", notesId:"1M_Y-VVnTcvMye1SFHt7zeR1qp9xJOQNM", dppPdfs:[], dppVideos:[]},
    {num:13, title:"Part 13", videoId:"13AWuc7Wjqzm_u2erAgwK9mREV8Oqps8u", notesId:"1zvJViUnR3yU014y_7MQZkZ0Oopx7cXpp", dppPdfs:[], dppVideos:[]},
    {num:14, title:"Part 14", videoId:"16avyjlVruiEFdGWHm0akL6WJyRYlfjuy", notesId:"1B0T5xSdQH2QBDewVZw9wL_sgZyLfe3lz", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[
    {title:"Combinational Circuit — DPP 01", id:"1vAFh66E6Ty82Gyo1JrkwsCJf_cFiHL6C"},
    {title:"Combinational Circuit — DPP 01 Discussion Notes", id:"1N_Ry0a1Fq9wo9CsHqTBoCxiDbg-x0xcV"},
  ], dppVideos:["1thoI46V-DVypDyKOZ_tEmJAxYuVS7gv6"] },
  { code:"CH-03", name:"Sequential Circuit", lectures:[
    {num:1, title:"Part 01", videoId:"1eUb8J28BZZkRoUpurwVs6Wj5_PlHVZKR", notesId:"1RXQfw-f1cye4kw6ufLoKteazZGWWzzwE", dppPdfs:[], dppVideos:[]},
    {num:2, title:"Part 02", videoId:"1Hvbtuhhs9dI8fH_OlZUvk8wGd4g6uZOU", notesId:"1TgXN79reRkyelXudkYdD9gVOrlLldklH", dppPdfs:[], dppVideos:[]},
    {num:3, title:"Part 03", videoId:"14o2QT6VZM0VjKtpx6ctaI0ZnFn6WfSN6", notesId:"1jxMfex5tS4ettyPsrmxylyHsHCdYSKUJ", dppPdfs:[], dppVideos:[]},
    {num:4, title:"Part 04", videoId:"1sfLKnZyDg1VTV3cHw1kD4U_HESbj1rI2", notesId:"1KEN9oB4ZP9mLrg573ueE6ukfeNHnG8Kr", dppPdfs:[], dppVideos:[]},
    {num:5, title:"Part 05", videoId:"1VKM_kp6nJPtbEAtakouTcYs_6hd9TEEZ", notesId:"1HHlytsrBHGtD9EhS8qxFSdPH447r8SSO", dppPdfs:[], dppVideos:[]},
    {num:6, title:"Part 06", videoId:"1qUJlruqQmpKIR7YZ9JcFBfDmPEb7ZaKn", notesId:"1wYVWPIt1VSAOe4DaqejUrvzfkmWMPyjM", dppPdfs:[], dppVideos:[]},
    {num:7, title:"Part 07", videoId:"1Nk0vMvDyVHdzmAsFHcKotvOEdypkz7v-", notesId:"1A9kovrJcxIJq00hXG-5eKO1IfBMIK25E", dppPdfs:[], dppVideos:[]},
    {num:8, title:"Part 08", videoId:"1zlCHoM2jHu0rbmI9sW8oXewIBSPCv-rb", notesId:"1rhL4F_lgu_UOKWHBckQXzvPVZ22o6FlJ", dppPdfs:[], dppVideos:[]},
    {num:9, title:"Part 09", videoId:"1v8Wq_-lEMG1mrlwUK2JXfQ-zPRa8Utci", notesId:"1iPaiqjz5Hy05FrMhbmX6N89Ml7bUyZ4X", dppPdfs:[], dppVideos:[]},
    {num:10, title:"Part 10", videoId:"1vUK1KTQYv18Pykf_wvfAKr2JZDdLTSon", notesId:"10XdjnvBU7tzGw1zm1FGaY3D1SKPI34h6", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[
    {title:"Sequential Circuit — DPP 01", id:"1OqwZfwSK_7r5DMPTo51uxoLIkV7FrmI4"},
    {title:"Sequential Circuit — DPP 01 Discussion Notes", id:"1mCHYHkVAOS7L2r4raiU3pTRQ6-2ty3pq"},
  ], dppVideos:["1_IKMyeh2Dc1GVL-bEM6PRhCYB8snGajp"] },
  { code:"CH-04", name:"Miscellaneous Topics", lectures:[
    {num:1, title:"Part 01", videoId:"1DeHMYIXorl3NWpPg0XwL_hnjpEoT4LRf", notesId:"1XWv1ArxiClQ3by9AFrqBY-ZHNQdekLnT", dppPdfs:[], dppVideos:[]},
    {num:2, title:"Part 02", videoId:"1NM3DyJ3IlsmTo8DR_vs1BW1FnnxuoQld", notesId:"1P_jBhDQlJSfqkJU5j1P2kXmvuyjGApn3", dppPdfs:[], dppVideos:[]},
    {num:3, title:"Part 03 (Extra Class)", videoId:"1cu3r3Omq0q84t_1v1noj0VR4eVdvEIjl", notesId:"1P1c8QvRSxeciSLLI-lEnx67OTlE7vymR", dppPdfs:[], dppVideos:[]},
    {num:4, title:"Part 04 (Extra Class)", videoId:"1R54iCCcc1-27HtCbJnAkarCXyeSvL0K3", notesId:"108sJ4efjaiiA4pMW9i0AgKqa7HeW9Kts", dppPdfs:[], dppVideos:[]},
    {num:5, title:"Part 05 (Extra Class)", videoId:"17W3o1yRHhXU7aAPWdtULXeI14qsQyek1", notesId:"1c9FLznWaxYfkT4arwpMvV80mVMmx6LhX", dppPdfs:[], dppVideos:[]},
    {num:6, title:"Part 06 (Extra Class)", videoId:"1ly7d40DM7o7T_aeJlcp_lQ9GsJCjr8dh", notesId:"1ZUdQ4fOilfsxBGdDaJsNiY1desd4dZNE", dppPdfs:[], dppVideos:[]},
    {num:7, title:"Part 07 (Extra Class)", videoId:"19lzGLyxb47KOmLFAY7Co6bUA40HF6AhO", notesId:"1wLUC3SNWKzbwzZkJQLtWY6pEUyJjdNMT", dppPdfs:[], dppVideos:[]},
    {num:8, title:"Part 08 (Extra Class)", videoId:"1wpRc1eQ74hQPHX0O4WXRU76fsMHBuuRC", notesId:"14K1-REKX1GfUtIEdSExm1AqvyNO8Tatp", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[], dppVideos:[] },
];}

function getDMChapters() { return [
  { code:"CH-01", name:"Set Theory and Algebra", lectures:[
    {num:1, title:"Part 01 (Rescheduled)", videoId:"13IGMh3MjVjG8YNn2arxBfl64GNfY0CLC", notesId:"1uOpJN1PmDuE-gmvUnw0WhbvOlAD22ohH", dppPdfs:[], dppVideos:[]},
    {num:2, title:"Part 02 (Rescheduled)", videoId:"1P3K15XVKL9R84Z-LxGXMhEp-O5ZT1Us9", notesId:"1mLCi9DneFAckYydW8Jxc4J9kDlimuI_5", dppPdfs:[], dppVideos:[]},
    {num:3, title:"Part 03", videoId:"1-Ojj7XBj_-idDHn8JC7MHOsJAKEaz4W_", notesId:"19xt7dqEc0aJJGkloqTOPxKdF2Fv13Crm", dppPdfs:[], dppVideos:[]},
    {num:4, title:"Part 04", videoId:"19WfNHEdf_-3IfU4cPCkScECzC_AU5gM-", notesId:"14Z-_NC3_dgvrqInIbotbZjmV3h_a0J48", dppPdfs:[], dppVideos:[]},
    {num:5, title:"Part 05", videoId:"1S1YxS9Iqj0zu9MhhmlRZ056XzpXW2p92", notesId:"1pIxwJqKGfeiJsUbfeF9sWBTr9HuxBMMp", dppPdfs:[], dppVideos:[]},
    {num:6, title:"Part 06", videoId:"1mMf4SAEYhOulGUK_ybtf8Dz447VzrhX4", notesId:"1h4RftHaWXLmwPj6hWoAkKjPifZfE3WNZ", dppPdfs:[], dppVideos:[]},
    {num:7, title:"Part 07", videoId:"1s7r8lP_UFanag3EnORe8wTjSSIjjwriR", notesId:"10rtlOLwPkGk4nSWXB9BZWjZIdZu_z1KM", dppPdfs:[], dppVideos:[]},
    {num:8, title:"Part 08", videoId:"1e18kUA57-n5Wi6FZLOkU9Ssk0XymJ0Ot", notesId:"1xU3tY7WDfbAf3omIgZ6P2HQnIsiUYygo", dppPdfs:[], dppVideos:[]},
    {num:9, title:"Part 09", videoId:"1bkpq3kkDSJ7Av3U1BQ0zHEnacIgeTq-t", notesId:"1wOAs5wh-1iDXz3pwsGTMA4g2yl2cnDKG", dppPdfs:[], dppVideos:[]},
    {num:10, title:"Part 10", videoId:"1UyyPDtY9QtUHvkluwwkcMxiW7dpU-tLq", notesId:"1JbhUk5kgZ23_UXBvella921dyf31eqCv", dppPdfs:[], dppVideos:[]},
    {num:11, title:"Part 11", videoId:"155tf5VKQ0mh9BfQCcu-5J6Z2HZfbZ6UL", notesId:"1NLqrPBJOacE-Euvh-V8VDCc_YRYyLzxg", dppPdfs:[], dppVideos:[]},
    {num:12, title:"Part 12", videoId:"1wrjK6G04k4MLB1JhF3MlWTChxZ86UPGM", notesId:"1W5csSAiQJOqHY07epaqn7gSFAXFZ2KIJ", dppPdfs:[], dppVideos:[]},
    {num:13, title:"Part 13", videoId:"18aD3rQdPT3aMYrARn9BszvweIQKSZDEm", notesId:"1PiECZqSWaD-pTv9QK44ST0ZMNRRrG7q9", dppPdfs:[], dppVideos:[]},
    {num:14, title:"Part 14", videoId:"1PMwgBuutvUHI5l9xYjmW6flxzY2nxFxD", notesId:"1zxFY9jHxijL2cXLpAXJyRWRLsDAluKm1", dppPdfs:[], dppVideos:[]},
    {num:15, title:"Part 15", videoId:"1--SAWVWg5b1_UrUY4-EaQKFLUMYMUyPj", notesId:"1Grd7guF8OoEML48EIRUUDJvsNrirIHM4", dppPdfs:[], dppVideos:[]},
    {num:16, title:"Part 16", videoId:"14aqUe3wUT1B5Pra8pQIx2OZeA2ZYrw_I", notesId:"1MLrW3pCEb9ymXU64SycsGnDnvVkBWpW1", dppPdfs:[], dppVideos:[]},
    {num:17, title:"Part 17", videoId:"1Wm1Ywpm1KMh1i2i9OzgcLSoeB25UV8sO", notesId:"1UJ6sMXuoUzg0BV2rfuNzfsfugWOHRbNr", dppPdfs:[], dppVideos:[]},
    {num:18, title:"Part 18", videoId:"1KrO70JKBMfwsD5SfLk3u_gIUamA2Dk7J", notesId:"1eoXdN6HcPyYFANY6XWuS7II4g4LylxGE", dppPdfs:[], dppVideos:[]},
    {num:19, title:"Part 19", videoId:"1EPjkkL6GXf_6RdnN8GURNMSc-9slkzhD", notesId:"1NqyCb2FD562TUg2pcjT_IIbgH4LFsFsj", dppPdfs:[], dppVideos:[]},
    {num:20, title:"Part 20", videoId:"1XM0x5AX6p1pkvdKlGUCwV7RawixObEe9", notesId:"1XK7BpFKclVa0_F-K6raGYYqknBgta7TZ", dppPdfs:[], dppVideos:[]},
    {num:21, title:"Part 21", videoId:"1yku0PmvM8srezxY-zxjoXcZk2iVx5mu8", notesId:"1VCJTfAdtcwEOyQIG4bh1D4u2DV2DKMaz", dppPdfs:[], dppVideos:[]},
    {num:22, title:"Part 22 (Rescheduled)", videoId:"1QaAidispz5wroRmFKHB6-jxfARXrtZwm", notesId:"1EC2xYwFtyg2Pr45xCuFNpW_uLrdTqZ3M", dppPdfs:[], dppVideos:[]},
    {num:23, title:"Part 23", videoId:"1vD-836VtdVCp1MlNDMbE6LI8nFrTECdJ", notesId:"1qovghk1VBTP0j-FNcpqQdY4LI_mFthjm", dppPdfs:[], dppVideos:[]},
    {num:24, title:"Part 24", videoId:"1JG3dydPsIFNYV9juIo_7QBD37Hx4nbEk", notesId:"1fdtcZM0F43eOigldKcSIsG-vAOzKFWGV", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[
    {title:"Set Theory — DPP 01", id:"1P9r25Muar3PdwHBv7Ls77Kotqgc9Lb5r"},
    {title:"Set Theory — DPP 01 Discussion Notes", id:"1TDzn2gdXtwKx1WZu7NFPMKaZH1ao1wd_"},
    {title:"Set Theory — DPP 02", id:"14F8h-dtu7bforQl7GxLwV6QwFm3VapQ7"},
    {title:"Set Theory — DPP 02 Discussion Notes", id:"1I5TxlAymZDOgUUVYn13uDypgfmoN_lNv"},
    {title:"Set Theory — DPP 03", id:"18XQqmvpGIA6tHEE9mZpYseAUY2dHBFGL"},
    {title:"Set Theory — DPP 03 Discussion Notes", id:"1YQqNcJt3zcC5d37f84tcBXRibhTg2k6o"},
    {title:"Set Theory — DPP 04", id:"1Uxo7cxP3JGZQiDhuz1iJyKGUq5zVRxOS"},
    {title:"Set Theory — DPP 04 Discussion Notes", id:"1VHHd2QwU2yFweIIPdEngp-0TO0zmsp8N"},
    {title:"Set Theory — DPP 05", id:"1klGPPnw25kQJ1Jw4sEqXG4i9c8XKyPPk"},
    {title:"Set Theory — DPP 05 Discussion Notes", id:"19e4hgW1qv9ulQPvHWSsAfECrmyOj_INa"},
    {title:"Set Theory — DPP 06", id:"1WsxLyMkBuVwaEdQ4T1NkiAPwNCYUp1p9"},
    {title:"Set Theory — DPP 06 Discussion Notes", id:"1cJ3YWsoTUdqxI7SfNoyUIZ2PPZl9c0aF"},
  ], dppVideos:["1ruWFN71FC-1XaVtvSLWILjXtV85gGHNZ","1EYMJco7vLFXBLn9FbV9u3k3MLoihRzFt","1RFsEpGT8oK4sSXgcozexGZvUUcHE1ZCq","1GpBXS39908gMqVs7zABsBnXKWdox-GBW","1iR3wrRRfu5GCVO1Yt-VpSJqA1P7o97jR","1YoJTLxIvvHkqQVESNaE0xgrir5NQHaZF"] },
  { code:"CH-02", name:"Graph Theory", lectures:[
    {num:1, title:"Part 01", videoId:"13Mw2nFlcuaV33yz9jBwYHW4E0pndnsnr", notesId:"1-RpqBnKJ2SZfv47chnSiuI6ua98xuwg9", dppPdfs:[], dppVideos:[]},
    {num:2, title:"Part 02", videoId:"1lXvBGyyKHCfkwFoLqs7g_Je0OEL6KqBy", notesId:"1rr0P6fiMA_8sE6yn51ZUAtZHuga-rgMY", dppPdfs:[], dppVideos:[]},
    {num:3, title:"Part 03 (Rescheduled)", videoId:"1OwcPqxbDoYIGoFSAjah8E7GE9E3ZHIsR", notesId:"1ef9yf79R6lgnCz7m_T6YeAS1wOVNTWzX", dppPdfs:[], dppVideos:[]},
    {num:4, title:"Part 04", videoId:"1s1-3WQjCeJyJ-PPO2mFl8JkIJFu1AhQt", notesId:"1FcNZf-7y8fNRifD2uif-l2J4ZTfy6gSy", dppPdfs:[], dppVideos:[]},
    {num:5, title:"Part 05", videoId:"1EQnxyo1zi64fN0idQhmzae3gq4VCG8Xt", notesId:"11RDXo80zQB37egNSmz7ouMTDr8-QlNeS", dppPdfs:[], dppVideos:[]},
    {num:6, title:"Part 06", videoId:"1tAt80MKurdiqjD1rYZRBrv__C4OX3ETy", notesId:"1PVwjl3eCaXYAo4CmhRMx-K0T6N-NQuET", dppPdfs:[], dppVideos:[]},
    {num:7, title:"Part 07", videoId:"1TYY_EUWkD4qfn6rflfpOd_3vd3Px2odQ", notesId:"1x0KgV9kdq0p1slHddPcWJZ3pDNcmFg6A", dppPdfs:[], dppVideos:[]},
    {num:8, title:"Part 08", videoId:"1dfJo80w82ArIww4o7cVBjLW9VG_tePfQ", notesId:"1gkvuP1U-JWLoK44H5eonjMu1k1Gcr9QE", dppPdfs:[], dppVideos:[]},
    {num:9, title:"Part 09", videoId:"1oU_qNZM667nMbRvlG68OdX7cHVxH7EgE", notesId:"1zhLQI3fqW2KnCCJpXCs8DnwuYGtrVwvd", dppPdfs:[], dppVideos:[]},
    {num:10, title:"Part 10", videoId:"16n--HSF8KZOOWgDp2KgMV5pT1KoHx89_", notesId:"1oULzCi18LwOIiPrKQy1gMfyDy99ji4Jl", dppPdfs:[], dppVideos:[]},
    {num:11, title:"Part 11", videoId:"1IjnO6Uh22U_5wMHyB6mwSKZPRAoR4lCl", notesId:"1ByoAamqoWAcCqeX23rVYm4UkhQHNrxQ1", dppPdfs:[], dppVideos:[]},
    {num:12, title:"Part 12", videoId:"1P2Bsbi_p5JE3xGF1XXgQdDHBrpNpULaC", notesId:"1R4W4i6YfV0uTn62DOvQRzkG9dlCTloOv", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[
    {title:"Graph Theory — DPP 01", id:"1oeSzArtse8Rxjxcs7ePUQXEDyk3j09YR"},
    {title:"Graph Theory — DPP 01 Discussion Notes", id:"1cgPrb3O6qb9SUSDBKqdsaLFl6XJ2ePFe"},
    {title:"Graph Theory — DPP 02", id:"1IfyqEt31Vxa-Ff5JALmuIIIW_huGPzqP"},
    {title:"Graph Theory — DPP 02 Discussion Notes", id:"1xxCFWBAHSn7nFuF8bTmQgH5OYkEBEqRt"},
    {title:"Graph Theory — DPP 03", id:"1SjaJg_w_iGIoeiaEvPVasxeINJE36KoS"},
    {title:"Graph Theory — DPP 03 Discussion Notes", id:"1bjzJfVD4eIBQ0gtOdzTaKnhkdOijwZT4"},
  ], dppVideos:["1LIS3q9tXr3JbFQmfF9A8Dmo3g7OOEXjk","1hHFXBioak6kjRxBZp0lYPKfFgXYrcmuB","1R5JVIvRf7QtJLCWktJgmh0CpbWFlqdfz"] },
  { code:"CH-03", name:"Mathematical Logic", lectures:[
    {num:1, title:"Part 01 (Rescheduled)", videoId:"1lKwjaf5i-5hAe_9wtQx3eHP6xYcgKy9H", notesId:"1kwzw77fBaSD4dhrQUUR1W8AZM4oWeHl6", dppPdfs:[], dppVideos:[]},
    {num:2, title:"Part 02", videoId:"1gzcmB0UhZ1g94EgCj71thpWkm7bbEJy3", notesId:"1gVjNeKgBs55Koj56_T0Eka7Nh4qdjIFX", dppPdfs:[], dppVideos:[]},
    {num:3, title:"Part 03", videoId:"1rQroomOq78T6cXq_wlXPc3Rk4_KjRHCM", notesId:"1cA8a6a_6kZ9JYD8ZpsKbUFVKtriBuKNW", dppPdfs:[], dppVideos:[]},
    {num:4, title:"Part 04", videoId:"15P0rocNP7mh1PGsyfL-2PZsVHRsLavuG", notesId:"1MLkXV6lFgFPXQUZrBQJ9GjMdsk8t1s8b", dppPdfs:[], dppVideos:[]},
    {num:5, title:"Part 05", videoId:"1P82wrXIUWMQkJ4YKFUuKkcTs_AJMSytF", notesId:"1igdrKEPodAhiOpGkTa6pRNob__ZaH5Jb", dppPdfs:[], dppVideos:[]},
    {num:6, title:"Part 06 (Extra Class)", videoId:"1vHJyqy3Ca-I9GhQ2u7hq82y6eLqTeE24", notesId:"12SSPZx445Ubhk5jMjLGLJlDEuno8tB70", dppPdfs:[], dppVideos:[]},
    {num:7, title:"Part 07", videoId:"1cURH7Ns3aDi0PnvAF-1t21p3lS9MwCzo", notesId:"1Zm70MMOmfWDfFIPCgOtUlrm7CwxTpngP", dppPdfs:[], dppVideos:[]},
    {num:8, title:"Part 08", videoId:"1aTfJsSp7c8gylEbzPZvM8o0OKdCb9NAE", notesId:"1_-QUDHWkoNNhYJj8NRAdHp3njSy1Mkxl", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[
    {title:"Mathematical Logic — DPP 01", id:"1Thq54ai9E0cMiCeBrfKGwidWRz2aw3Bl"},
    {title:"Mathematical Logic — DPP 01 Discussion Notes", id:"1onvVmw3-K_h1UKLAojKNYY4mMukZyfoG"},
  ], dppVideos:["1QPZsatzpbvdWRnkmS-MS7mYneCjtCXn5"] },
  { code:"CH-04", name:"Combinatorics", lectures:[
    {num:1, title:"Part 01 (Recorded)", videoId:"1nI7azDH7QwPhhMoD2V5vdvnkLsaI5TpV", notesId:"1-mo7B8DXG9LGrR4k7XWJD_ToQ7MdJ5F6", dppPdfs:[], dppVideos:[]},
    {num:2, title:"Part 02 (Recorded)", videoId:"1ycPNdtW8XvtwVRO4ASlmAzUEFvrgV9RY", notesId:"1Izj3eoaLKBhrcEJYfaIGqTkstYS288g-", dppPdfs:[], dppVideos:[]},
    {num:3, title:"Part 03 (Recorded)", videoId:"1sAH63CnEyHv8xJkFHvGaHhD6yti9i-hl", notesId:"1Vegsu8WNaUSY0NU59BrF6ZwKWVZSONgU", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[
    {title:"Combinatorics — DPP 01 Discussion Notes", id:"12A6ibefJ9INTVS1jPxaTvOQlYeKdVyjY"},
  ], dppVideos:["1AisNTrGGm-94JHYSDNLSghfZJsnlBShz"] },
];}

function getLAChapters() { return [
  { code:"CH-01", name:"Basics of Determinants", lectures:[
    {num:1, title:"Part 01", videoId:"1zJHM2-rH70SAUvSB1qEqA1NBRdhYcy53", notesId:"14Kb4zBD6DHk_mgXtyJhZyGwaiGpQ3aiL", dppPdfs:[], dppVideos:[]},
    {num:2, title:"Part 02", videoId:"1fXmm3itbLBc1UoydekxYLdKrR1EXVhgH", notesId:"1CTXaIHcKEyf4V48YlQm71x583YzRBW6H", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[
    {title:"Linear Algebra — DPP 01", id:"1TeFFW4fLVnYU6frTBUyHbiRN_C91HvMu"},
    {title:"Linear Algebra — DPP 01 Discussion Notes", id:"1e8VIpUI9ZhrF6pzQTh_OfPo_xq28hKy9"},
  ], dppVideos:["1QwmQibAYSqsFqv4NHnn7Ke5vsptONAUN"] },
  { code:"CH-02", name:"Algebra of Matrices", lectures:[
    {num:1, title:"Part 01", videoId:"1XLyECDIQvQrarFjr8EiqzmdgGa_iT6BS", notesId:"1uB-VKf-pqMiFqtlNctqWPz2Aro5MDxZt", dppPdfs:[], dppVideos:[]},
    {num:2, title:"Part 02", videoId:"1injJ7GsmIdmLy3E6Xpkr9av57EavXnks", notesId:"19N1g_MTyzo6t08mFmcOjVi_PSBtiW8AU", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[], dppVideos:[] },
  { code:"CH-03", name:"Rank of Matrix", lectures:[
    {num:1, title:"Part 01", videoId:"1wKSXzmbeMBxrbU3pAIdPK7qkVsvAduc3", notesId:"1_OPIM2WQf7UCAWlhSmcfdtijpxM_BIX2", dppPdfs:[], dppVideos:[]},
    {num:2, title:"Part 02", videoId:"1LVpr1dLd880qQ8ltFh8P8-cFp-FD9HzD", notesId:"1ikonzR7rowlgT5yvikLSS6A8JJNAlkrC", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[
    {title:"Linear Algebra — DPP 02", id:"1uiwbAz686JY_hbqPuLkTwZ40loTx9JTn"},
    {title:"Linear Algebra — DPP 02 Discussion Notes", id:"1ycGfkLHlwU7dImYJLuUgsNafoT6FaDrG"},
  ], dppVideos:["1nCSszgGnW_3OGFbvJZi9s0x9dLlxQebT"] },
  { code:"CH-04", name:"System of Equations", lectures:[
    {num:1, title:"Part 01", videoId:"1Qer696iXmG3DGRq9AX219yFpDY9Zsa2c", notesId:"1qPEVW4QBW85qBG_h4cUUQlaCxT0g-sic", dppPdfs:[], dppVideos:[]},
    {num:2, title:"Part 02", videoId:"1yzd3SZb_J_krWQDKEtEi9AjdA9IJnht_", notesId:"1UkFqedKAAo3lSQr0dpAuwAJoS1hJ76PY", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[], dppVideos:[] },
  { code:"CH-05", name:"Eigen Values and CHT", lectures:[
    {num:1, title:"Part 01", videoId:"1BUdK3TzW5jhxv4vpUYL2s4urv-HtdBu_", notesId:"183pV1IpYmIQK26jE82iG4Yn3Uj_SjqJF", dppPdfs:[], dppVideos:[]},
    {num:2, title:"Part 02", videoId:"1lZy3-70uhXO4_dDy3Cl6Z00Vub2HrfwJ", notesId:"1Jg2yjRg9H-D4NSbTeF6AcyE_Xa120sXk", dppPdfs:[], dppVideos:[]},
    {num:3, title:"Part 03", videoId:"1RLkgg741yzw3czoLgAeXoIxxI_20VHom", notesId:"1bwrn5wNuhSd0qEPNsk5a50zjBtdOrije", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[
    {title:"Linear Algebra — DPP 03", id:"1TT0oen630P0w96v8_P7n1u0Y2jOSzDst"},
    {title:"Linear Algebra — DPP 03 Discussion Notes", id:"12g_OhiCAonXS8CuHVOnCH1Swc8FjpTOT"},
  ], dppVideos:["1JmCG8zuz0eG1hyvUkbpsWO_13h1ha9I1"] },
  { code:"CH-06", name:"Eigen Vectors and Diagonalisation", lectures:[
    {num:1, title:"Part 01", videoId:"1-Tonir5qw5I0Y3QcSRLSRfJyvJ7Ls1vp", notesId:"1yl1AAfMHkwWYh4kWGDkuh3IAsrbZ_1EC", dppPdfs:[], dppVideos:[]},
    {num:2, title:"Part 02 (Extra Class)", videoId:"1wBKUNq9-j2eBFE9NxNMg2sxUEIHqXTAk", notesId:"1x2G6JhCvkhe7om07k9OQZrdNCn4mrN8T", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[], dppVideos:[] },
];}

function getCalcChapters() { return [
  { code:"CH-01", name:"Functions and Graphs", lectures:[
    {num:1, title:"Part 01", videoId:"16V0Xc9uPvyH63d14f4annnGvvJmEwSFl", notesId:"1Lq9AqWpoq6NyOLqRkpfduJNDbif-if3u", dppPdfs:[], dppVideos:[]},
    {num:2, title:"Part 02", videoId:"1ayGFlJsYeqJUaa2BWViI66kY5-y4qATP", notesId:"1lvZH7_PunT1kWAi2LeODh5m_VuSRmOBJ", dppPdfs:[], dppVideos:[]},
    {num:3, title:"Part 03", videoId:"1hisNWvlVD0jxJNs84llo7IMbdZvC5x_s", notesId:"18ITJI1ddpB9lQB8_2jwppDpCaVFTAhQY", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[], dppVideos:[] },
  { code:"CH-02", name:"Limit, Continuity and Differentiability", lectures:[
    {num:1, title:"Part 01", videoId:"13fNKx_Uk9pdCGfoSRi3puVjwulrcuvdk", notesId:"1CUjew2N1BnxE3lRJZ5NWuF2WhVq8il2W", dppPdfs:[], dppVideos:[]},
    {num:2, title:"Part 02", videoId:"18-FV3nycPUUo8mb4BdgiuUvGzf7fMAct", notesId:"1FiyH-07brC5ATiiYBabaPsts8MDfqd9N", dppPdfs:[], dppVideos:[]},
    {num:3, title:"Part 03", videoId:"1REiBjPZ_YlUZoFsILZROw-0A0ftKWzIz", notesId:"18mgueM1wvGlpxCwY_j-EjEHPb9b_XjTs", dppPdfs:[], dppVideos:[]},
    {num:4, title:"Part 04", videoId:"1EMfxWTMpsuyz_nXdp8skxLmEwHeJYrUe", notesId:"1KeCYNgU2fBJMf8c1GDkEQzjJVSHv064g", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[
    {title:"Calculus — DPP 01", id:"12BTxGvU4B62ImiwWVKTANRwa72zOxPi_"},
    {title:"Calculus — DPP 01 Discussion Notes", id:"1vxTe4CpnD6OUoR1JB5qebnnvDaCbML2S"},
  ], dppVideos:["1j7-1BNYNGbPad3d8hMdSZ40MmqzIkHVM"] },
  { code:"CH-03", name:"Taylor & Maclaurin Series", lectures:[
    {num:1, title:"One Shot", videoId:"1YJUIGZ2bwzKLqzSxbx8BN49T6pwPpmGr", notesId:"1lIUGTI03YmcjvDmFJaBWXkUlZQowkDBB", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[], dppVideos:[] },
  { code:"CH-04", name:"Derivatives and Their Types", lectures:[
    {num:1, title:"Part 01", videoId:"1inuK6C-FQPgpZFYEPAeFAIyMBJa94-4L", notesId:"1U6vTs0Vq92ibWjP8G3I7Q9tvTB-TUil2", dppPdfs:[], dppVideos:[]},
    {num:2, title:"Part 02 (Extra Class)", videoId:"1_d9zHHyjCOyWPEa8X9OcZZ5DsQojGM_o", notesId:"1Qc2h3c3qIBayPagOURbMDSYpLjgHxlFu", dppPdfs:[], dppVideos:[]},
    {num:3, title:"Part 03", videoId:"14JNDqx1KpWFUUNElMRFW96ZK2Em_1AKU", notesId:"1VdFS-HsP5RUFt5_Gh-Jql08w9v30twNG", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[
    {title:"Calculus — DPP 02", id:"16PE6P3yVKbfs9LRIReBpFbT17W5d6P09"},
    {title:"Calculus — DPP 02 Discussion Notes", id:"1SqUQtYA-mclvR6A1OFe-DAAhHxwx6e9m"},
  ], dppVideos:["1tW7Qz1dP91Uw9-JVDOqaRAbfC6zV-C0w"] },
  { code:"CH-05", name:"Mean Value Theorems", lectures:[
    {num:1, title:"One Shot", videoId:"1FhbiSWBc0CPK_1Gcv0GiKwY0ipPsWNnG", notesId:"1U87a2VWV_SNDogVZf2n9PMNnmH4FIerG", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[], dppVideos:[] },
  { code:"CH-06", name:"Maxima and Minima", lectures:[
    {num:1, title:"Part 01", videoId:"1YwCEn6Ie0TrnV9wAvyC8c_3qpFJJ8uY1", notesId:"1SEpHQpVNQqEzA-heR3eBhS4ND6Hdv9za", dppPdfs:[], dppVideos:[]},
    {num:2, title:"Part 02", videoId:"15Y8kgEOawP31sD7jPy91kWIuD6L5pTLh", notesId:"1WZLuPZsEG3sL6K5Ecn5J2A548YnlR4Zm", dppPdfs:[], dppVideos:[]},
    {num:3, title:"Part 03", videoId:"1wCiu0KoKP_R4pbPzl2aAhYZXa1IdDrAm", notesId:"1IENupWmg4alASv1mOb2QoDfSSKoL7SFE", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[], dppVideos:[] },
  { code:"CH-07", name:"Integration", lectures:[
    {num:1, title:"Part 01", videoId:"1JR5CQifNW6_VttpvYcl7TaG9B9jEcCB0", notesId:"1U-_LZQ0KwVmyzvyKUQ727QH0s7IXNE1X", dppPdfs:[], dppVideos:[]},
    {num:2, title:"Part 02", videoId:"1fwdfNlrUIZK-fD0nERNlJeLFGIXL4WG_", notesId:"1ooL1c1BvrxPmxTu2jCwBzd-rn7LWKzDQ", dppPdfs:[], dppVideos:[]},
    {num:3, title:"Part 03", videoId:"1DYFsECLFcKFzAq-bAYr6OpyRRmvfZkNA", notesId:"1eLgloE_q5gIGhFhqTJAwMJTOnc5aRBNS", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[], dppVideos:[] },
];}

function getProbChapters() { return [
  { code:"CH-01", name:"Permutations and Combinations", lectures:[
    {num:1, title:"Part 01", videoId:"1twRxFgznzzntk-C7Ed6I4MkO5zcxR7cq", notesId:"1tzBFLXaHDxzidZNAxFx4OurRReEDUZ2Y", dppPdfs:[], dppVideos:[]},
    {num:2, title:"Part 02", videoId:"15BtOWzTDRRYwgUQO939NdLekO1KXD7In", notesId:"18-_5M1YhMyGQnu37Fs7WgwaKb_hquXh5", dppPdfs:[], dppVideos:[]},
    {num:3, title:"Part 03", videoId:"1Xy9A2toef1DHSGiYG0FlZI6CjNvggu2e", notesId:"1ojQ1GH5bVRz7iKEGj-0a0MSVjTXD0HKW", dppPdfs:[], dppVideos:[]},
    {num:4, title:"Part 04 (Rescheduled)", videoId:"1aDwPu_IlW2Xd92ij1l82uNimCYK1Qd_d", notesId:"1MPorKB5W4EMRSedIxn4CZP4rJUpG21Dj", dppPdfs:[], dppVideos:[]},
    {num:5, title:"Part 05", videoId:"1RYgbdFQLXuynSXq92LEq7aazLWxxm_8M", notesId:"1DQELFo85TXW9vSNMJER8eqZNqrPH01tb", dppPdfs:[], dppVideos:[]},
    {num:6, title:"Part 06", videoId:"1fmkDDcGgf0c0uHeNBeuGCRfgCH1Vqmxn", notesId:"1W0gP7AbuLJTxZTY9SA_NAsC0jpVbRdOJ", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[
    {title:"Permutations & Combinations — DPP 01", id:"11G_GO9__iY5bsVMONwOX1nDiKDjOIAzB"},
    {title:"Permutations & Combinations — DPP 01 Discussion Notes", id:"1LVsnsVCkA8N2T8hU6vNhfEcO4-EfGvW6"},
  ], dppVideos:["1IEqx0_wv8t1pmVWk_2DDPikurGhVHDGH"] },
  { code:"CH-02", name:"Probability", lectures:[
    {num:1, title:"Part 01", videoId:"1QNxxDLwCjMbfQHLXdyBC_ZY0Oe14kht_", notesId:"1BgX1P11C2iJNr6G6KxxeMbUxm4BF0fk_", dppPdfs:[], dppVideos:[]},
    {num:2, title:"Part 02", videoId:"1sIEPatYGSp0ptDoqxLCIL-OsXJ-N74yD", notesId:"1U_1k8-I7RwnyAdXdy9z7W2CXTGH5dFWN", dppPdfs:[], dppVideos:[]},
    {num:3, title:"Part 03", videoId:"1vBHRhhRPusMQBdybBLSn-7VgjC_nvxhg", notesId:"1zCSd-7WfBpwmFXeKuyMD-sJOHigYK-uA", dppPdfs:[], dppVideos:[]},
    {num:4, title:"Part 04", videoId:"1lQasWJ-ZBTGGzkDAIKYs7ZOm8B-w4D21", notesId:"16CMX0RMpNl3COPYzXB6S0o_IR0sLXcWG", dppPdfs:[], dppVideos:[]},
    {num:5, title:"Part 05", videoId:"1AUZ6hpFfVyJPKVmPhmyXoVh2TsNUqbch", notesId:"1xwwsaBz5CuruhZJPGwyNEiRjsN_DXVcr", dppPdfs:[], dppVideos:[]},
    {num:6, title:"Part 06", videoId:"1T_twWUWNezjSqyrDDt1C1wKuyliMR3nZ", notesId:"1Z5FFyTpW22VAVu6MjvUWqw7tYSU_I-dL", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[
    {title:"Probability — DPP 01 Discussion Notes", id:"1_mw9NgqMzPYZ2AFcrVh27WOL0WuphdKd"},
  ], dppVideos:["1Iy_JwZp1ilbL17AXdOEfgDlSV_Fkjf_9"] },
  { code:"CH-03", name:"Statistics 1", lectures:[
    {num:1, title:"Part 01", videoId:"1d201GPV_PMGQUulDIoyobIqxYwSbWlzx", notesId:"1pDC0Abvnbc_Ri08b1dJG6mcuvuVCfHWr", dppPdfs:[], dppVideos:[]},
    {num:2, title:"Part 02", videoId:"1NFqvKNayIYFcwqNhFaAQgEHdSw5NM_U9", notesId:"1DpsyJEB8QDbWaWVuekSLhtxMb09A3coU", dppPdfs:[], dppVideos:[]},
    {num:3, title:"Part 03", videoId:"1l9WLJqsqbK-3C7V3y0H30bRLliuY5saR", notesId:"1f47-f_D78C4eOt7048kNZXLc2K4ou52D", dppPdfs:[], dppVideos:[]},
    {num:4, title:"Part 04", videoId:"1Ja5uLzbVqeCJR2QlXiwezN0QmD0TAzFm", notesId:"12aCtbvqLAmroGfgMC64IfRs4CnYi29Tw", dppPdfs:[], dppVideos:[]},
    {num:5, title:"Part 05", videoId:"1CG-U-uD4XHL0KeU5duGwzy_HEqTYh_Vj", notesId:"1z89Rf5KCTBJF6XW2un5XOPeIZ2pJ9ONL", dppPdfs:[], dppVideos:[]},
    {num:6, title:"Part 06", videoId:"12SWJS3VtUVVizjyuGyuEUrJiD8YDiYM0", notesId:"1nwfAXGKodIXOndtrao4f_Xu23thwZy42", dppPdfs:[], dppVideos:[]},
    {num:7, title:"Part 07", videoId:"14Wj2YMPCH6UhFuxwwG6h2btILGLVyejB", notesId:"1AXaMHgoUGhORBUNQAnEFlf-Ef1BW5500", dppPdfs:[], dppVideos:[]},
    {num:8, title:"Part 08", videoId:"1879tAhW43NLBddczqbqsu-f-KEJNV-UA", notesId:"1XC1Leff6pAse6S43FRvSLbKuIP9t0Ftj", dppPdfs:[], dppVideos:[]},
    {num:9, title:"Part 09", videoId:"1YUQHi0T0WGWp1M8kZjd6gfx6GX8j53Ei", notesId:"1anTWJYjnIK-Vx-BefID77cL_gIYTvmfD", dppPdfs:[], dppVideos:[]},
    {num:10, title:"Part 10", videoId:"11wqcPeWEiCDKf6AG0BzSvQJBUrdPd9uM", notesId:"1fF--1Uf8QOuSlrZ2EllY0tPaSBGC7fdo", dppPdfs:[], dppVideos:[]},
    {num:11, title:"Part 11 (Extra Class)", videoId:"1ZtFYhZxvkcjbZ3ZYUOE-2K1lQCM1hdeb", notesId:"1kSSf96WtUwvEPqEld2LlDIndoabdY0pH", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[
    {title:"Statistics 1 — DPP 01", id:"1UNRDNau3jJfJ918Xz3L98XGhN7qiUwHX"},
    {title:"Statistics 1 — DPP 01 Discussion Notes", id:"1piCgx915SOyPE_McC1Yrp3-6yjoz7UtU"},
    {title:"Statistics 1 — DPP 02", id:"14w7HOh3N2GBQ8YHiN5H0CSzqGL7kTlcA"},
    {title:"Statistics 1 — DPP 02 Discussion Notes", id:"12vqHCMeGB8ZsFXMKMTkGC50D3EBx0Ult"},
  ], dppVideos:["1GlpFq6hXMuCKVYldLxLDycdDeyVvtdGz","1MLTuLfErYzMHCajOyg2smCm2FNm630SI"] },
  { code:"CH-04", name:"Statistics 2", lectures:[
    {num:1, title:"Part 01", videoId:"1x5yfXqr583u78HR6n2Bl5C1rjiZobugQ", notesId:"1u86CE-aFFYbNdMYghAQjHK3ahNH2vtzD", dppPdfs:[], dppVideos:[]},
    {num:2, title:"Part 02", videoId:"1w47piyx0wRSUNBR89R-YqHMyewfE6vzC", notesId:"1e6WejEsur3scIPk2ian3F8bOVYjjeriV", dppPdfs:[], dppVideos:[]},
    {num:3, title:"Part 03", videoId:"1Effq3yElELLBR2fdgVb1EHu0VUa_MOez", notesId:"1ZLd_34NQR73_KzAM6_vGL__ImITS12IX", dppPdfs:[], dppVideos:[]},
    {num:4, title:"Part 04", videoId:"11PlmKQ0V67QBDbwEzYpT-dkvzGZohDR3", notesId:"1txbrmGyn7H3IDOce1tZVQXioJYGOQoH8", dppPdfs:[], dppVideos:[]},
    {num:5, title:"Part 05", videoId:"1XJDyy65mOCvpG71WieeSByTE8_nKykos", notesId:"1rvcd7_Ax70qL-ShVW5SHv8YlmVThf1ED", dppPdfs:[], dppVideos:[]},
    {num:6, title:"Part 06 (Rescheduled)", videoId:"14emKfYrnp4ar5e-lpZsMPQW8RrYuK5v4", notesId:"1khJzfq72s4p0zQmcGLffBcdSx_S4iAs6", dppPdfs:[], dppVideos:[]},
    {num:7, title:"Part 07 (Rescheduled)", videoId:"1e0E8BNwlqk0a8d7SKIRZpfoHMTdgsvX7", notesId:"1kuoDgjwNR-L6NkaTPmKJVLJBbOG6GaM8", dppPdfs:[], dppVideos:[]},
    {num:8, title:"Part 08", videoId:"1jvnjlh5aV4I7nCog98O8qyhthmq29XP0", notesId:"1dzKIfU9fWcu8HDxVWELsVWx0iwK42Cam", dppPdfs:[], dppVideos:[]},
    {num:9, title:"Part 09", videoId:"1SiSTYDekDYnmh3Kdcmjkyl2YV0TIpKBo", notesId:"1sqIX0TvsRnX43mT8iUIYFkHk76IlmAc6", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[
    {title:"Statistics 2 — DPP 01 Discussion Notes", id:"1GVhSr_wS8BoQHC39dNxJbzSTh0myo-nZ"},
    {title:"Statistics 2 — DPP 02 Discussion Notes", id:"1uaeC8v4bHl7L6JJVXoSOTQJbP_VmAL8U"},
  ], dppVideos:["1db410EsOhL_LTa0TAONLmOwZWAJ0f-ub"] },
];}

function getCProgChapters() { return [
  { code:"CH-01", name:"Data Types & Operators", lectures:[
    {num:1, title:"Part 01", videoId:"1LiE7f5cyzHjIR0eG6f8_tnl9l9eYYbwp", notesId:"11BaMrY2tftlxCNIsyVw_-9yF46qf04eC", dppPdfs:[], dppVideos:[]},
    {num:2, title:"Part 02", videoId:"1h-QC--wSljz8MQbM9z5a_Tt6VDpunV-A", notesId:"1MZSDHEW-wchuBvqp3N0MNbaCCI0jTs_P", dppPdfs:[], dppVideos:[]},
    {num:3, title:"Part 03 (Rescheduled)", videoId:"1f4Oh0x1x007fgPKk1lBs9lXCrHGLOn9l", notesId:"1Si0UUmV4-np7qwJAv-Rd8Fc9OewOYKQs", dppPdfs:[], dppVideos:[]},
    {num:4, title:"Part 04", videoId:"1meo65FqsoBSPWZib4LktVeMZIJCwyYBk", notesId:"1btTzFanpq7Oi48O0VjS0BDD-gPBR2r7R", dppPdfs:[], dppVideos:[]},
    {num:5, title:"Part 05", videoId:"1Z4Bw43HItHsfYmHCK3tU7zvAsSmehYr9", notesId:"1G0LqT7mlcjoXwdhfkI86fWrE0aBS0nDU", dppPdfs:[], dppVideos:[]},
    {num:6, title:"Part 06", videoId:"1br0SadoJgn7Ru6z1_XarHbj34N4dgPbO", notesId:"1Omy1Bhq-YrJgfT6qwKeRuPQ4IDYKDJIZ", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[
    {title:"Data Types & Operators — DPP 01 Discussion Notes", id:"1gfvJweAqMgJg3S71_EQFxns0euCvRa88"},
  ], dppVideos:["1ZpBLW96sAAEzkSQwcyUf8K9v124obosG"] },
  { code:"CH-02", name:"Control Flow Statement", lectures:[
    {num:1, title:"Part 01", videoId:"1kw18m8jFpTJFls0WylVm8tOxnGLjykMA", notesId:"1lt8ueKmdpfr55j-lS1GIn9oYEFT4OGID", dppPdfs:[], dppVideos:[]},
    {num:2, title:"Part 02", videoId:"1_vTyUs6jU9h_62BKwr9EzMa8gzF_k7WW", notesId:"13cX97YWvIhGhPjiQ0sPSjGw3n2HhJ3ZE", dppPdfs:[], dppVideos:[]},
    {num:3, title:"Part 03", videoId:"1QT_AK-3sg7rfOEo9143Z8Avn6XZP5NoU", notesId:"1kZqvJ_eaWKvPr7FioJNcXGQP9nGNasfG", dppPdfs:[], dppVideos:[]},
    {num:4, title:"Part 04", videoId:"1hj-ILTeS5_nf8DxSylxjPuCdbCuwSlpe", notesId:"1houwlbpz2SKZP7gcHVJh6uJXvZjOiZNx", dppPdfs:[], dppVideos:[]},
    {num:5, title:"Part 05", videoId:"1byKfZOGP2bvvxnW8k8OlBJDOFwvfFOMS", notesId:"1U0ivK8HhBQ42y7QCsCfpjozYQJfGRffc", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[
    {title:"Control Flow — DPP 01", id:"1cNVCd4q11NKoC-PpjH8TYHsbHDR5mDex"},
    {title:"Control Flow — DPP 01 Discussion Notes", id:"1Ig8jxVghcLHlohyndAC8TbvDbMRkPUPU"},
  ], dppVideos:["1i023m7bfTDhuGHGemU3c0OmoOZfoRYYV"] },
  { code:"CH-03", name:"Function and Storage Class", lectures:[
    {num:1, title:"Part 01", videoId:"1qqtIMa_AqcdN0f0aWbPDiKbfDsxQbLzN", notesId:"10f0l20t0FVCE5w2FkpYk6Ywj5Ds--4Du", dppPdfs:[], dppVideos:[]},
    {num:2, title:"Part 02", videoId:"115YhLaNgVEH3lTn8AS17FCuIYkK5radm", notesId:"1wub8U9xuTe6Sqcw8BKI55T4TzCQh6zml", dppPdfs:[], dppVideos:[]},
    {num:3, title:"Part 03", videoId:"1u8gNKcpPLErKVFdXyUSRROshbXvxqLXu", notesId:"1sdsC5c7UNET5McBKixLnXj_n7pF_NGyv", dppPdfs:[], dppVideos:[]},
    {num:4, title:"Part 04", videoId:"1jQpJ9_46gtXDuUSs3kGUqGskSoX589FA", notesId:"18zTMrQnOfsxWL99F5LxSA_LSAC-qCsJY", dppPdfs:[], dppVideos:[]},
    {num:5, title:"Part 05", videoId:"1Qbmebl5HFvjM44q3MubmCeimPJA4DR8U", notesId:"1FZUxMhQvcsX-MfXmBHYsBumMBOSCvJDn", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[
    {title:"Function & Storage Class — DPP 01", id:"1E5ejK8Sxv0SRAq0lNjnObDC-vUJPrpK5"},
    {title:"Function & Storage Class — DPP 01 Discussion Notes", id:"1TnJC3RDh4xbtVZT06cQ-QO_vsXL6MimL"},
  ], dppVideos:["1CwWT9dN_isKvyZ1yyTI-TWC6jVILsnVc"] },
  { code:"CH-04", name:"Array and Pointer", lectures:[
    {num:1, title:"Part 01", videoId:"1qO5CzGsEJdYixgBuMVUJWygrF9U52D5d", notesId:"1nz0jK6Ql6rrU-eDc3hrZhre2X_9ztEoa", dppPdfs:[], dppVideos:[]},
    {num:2, title:"Part 02", videoId:"1T7e_PFnZCEkJ9ONE9ZosewQsgH7BC1G7", notesId:"1Bgw9HvoVrz9p0MUPN7MBx6vv1bKeEKGe", dppPdfs:[], dppVideos:[]},
    {num:3, title:"Part 03", videoId:"1ASM35OdTn9_CoagtoXq1BapA5dmoM1sO", notesId:"1JcVYOE8c7-w0NWM4ynTb2qEUPX0BL8cx", dppPdfs:[], dppVideos:[]},
    {num:4, title:"Part 04", videoId:"1OuuUYM93D2ZY6x_ln2l8DKQDCk34bF7Y", notesId:"1ON0Wmpxfg1liluxmz2HoTkghQPa-3LzT", dppPdfs:[], dppVideos:[]},
    {num:5, title:"Part 05", videoId:"1IAd8UMzUJlPCg2yg8Mz6bHF_Wa0mIxsY", notesId:"1gQKZ8EjTnegkm93VOi6jnIJVY1A47-vF", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[
    {title:"Array and Pointers — DPP 01 Discussion Notes", id:"1aq5dZmjK-Q9UzkXSjoGOMGN82AWWw58w"},
  ], dppVideos:["1FbCUJlFckiXbdEzOKGqHF1ngJRzk-PcK"] },
  { code:"CH-05", name:"String", lectures:[
    {num:1, title:"String Part 01", videoId:"1wnYPk4jup7bPHtQWexXPTJD19EGJCnOc", notesId:"1Bwhx5wIfufmKQ6aslvt_VCWmhR83P2gJ", dppPdfs:[], dppVideos:[]},
    {num:2, title:"String Part 02", videoId:"1wuGcFihAGXNo9SatteVdyT4mVMHzZwIj", notesId:"1J_FlnNuzqm0DJcSdSQAU1bESeJCVwFvH", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[], dppVideos:[] },
  { code:"CH-06", name:"Structure and Union", lectures:[
    {num:1, title:"Structure & Union One Shot", videoId:"1ePtZxP445xNUt61ltfxgszDUkQaIHkb_", notesId:"1-6EG5msX3OaZsCEGy17Odh8bOgYEPeij", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[
    {title:"Structure & Union — DPP 01 Discussion Notes", id:"1PvOy79h7brJCRKSqaDRoebqTvm70V7Y0"},
  ], dppVideos:["1IhiFOvdZ0nvy7OdToZDLDGrCc8OvZwMR"] },
];}

function getFCChapters() { return [
  { code:"CH-01", name:"Introduction", lectures:[
    {num:1, title:"Language Processor Part 01", videoId:"1RfSAQ090pFdsmBAN2Ij2dZP-fEYQat9L", notesId:"15XQT7A1_VHW0vrpmcvpzpODcYjI-6oII", dppPdfs:[], dppVideos:[]},
    {num:2, title:"Language Processor Part 02", videoId:"1YOznu-bRHKcpGByk6ITfpGhl2jHrLXAE", notesId:"1nLS9iM4yhiTT7ntnUG9DZwT5310DOt8t", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[], dppVideos:[] },
  { code:"CH-02", name:"Data Types & Operators", lectures:[
    {num:1, title:"Number System in C", videoId:"1uGpP5eyKm3wJyeZwTLDC-qCSFa-UOte2", notesId:"17E07Z6aUF8t8Ewkc9arivSZMdmxAwGpQ", dppPdfs:[], dppVideos:[]},
    {num:2, title:"Structure of C Program", videoId:"1pwckXby2eYxRgwI1hHUEZuymYGKPOq9h", notesId:"1i5pSMpQwNRR3A9RHmOT1B6I9JuBZv5Jy", dppPdfs:[], dppVideos:[]},
    {num:3, title:"Data Type & Operator Part 01", videoId:"1wC8riIeEgmBGd-O953BYxh-QG9dVpiw0", notesId:"12UYwMZnnitZw595ufwF1116zvJ1Yd2V8", dppPdfs:[], dppVideos:[]},
    {num:4, title:"Data Type & Operator Part 02", videoId:"1lLd5gynxlmfye0InXOi4TaDYJWBE4F6P", notesId:"1mD99U5-aNJuo7HTfzE2DtyKNvvKYfSoa", dppPdfs:[], dppVideos:[]},
    {num:5, title:"Data Type & Operator Part 03", videoId:"1VbSyx9QkBhKhjQ8SBmWt3X7sUtOv6SRC", notesId:"1n_w0Dp5BWGNXT3-IBr-4zG_3ziQK9bIq", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[], dppVideos:[] },
  { code:"CH-03", name:"Control Flow Statement", lectures:[
    {num:1, title:"Part 01", videoId:"1tms7TTH1cArvHewE3C97N1zjar3v9Zsm", notesId:"1zq8-AW4lZAq0tOCsv3bWue2L6xdJvmyi", dppPdfs:[], dppVideos:[]},
    {num:2, title:"Part 02", videoId:"1LHITO9_uZ-6Hy-mfOSG030l6Mn-rcp5A", notesId:"1P-paJcikUuQluSxxw8O7gHzb8ghOlpYU", dppPdfs:[], dppVideos:[]},
    {num:3, title:"Part 03", videoId:"19mhxdQc3Z69jvryETJGXcrhKs9z1EQVN", notesId:"1wLgUTfZg5rlXaaWJNJfqsu51z99KvR9D", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[], dppVideos:[] },
  { code:"CH-04", name:"Function & Storage Class", lectures:[
    {num:1, title:"Function Part 01", videoId:"1oCPOSwGHmqnTU4uBmyGs8ZhxdoDrs6Uj", notesId:"1kDMnp7QuG9t26Ld5k6QtXoxng0wuMiD9", dppPdfs:[], dppVideos:[]},
    {num:2, title:"Function Part 02", videoId:"1dorZ-ksFDeC409vMge-6LUh0yxLLu7X3", notesId:"1gLAbtMkW3cfKqP3bHHK-oHG806vt5eph", dppPdfs:[], dppVideos:[]},
    {num:3, title:"Local & Global Variable", videoId:"1dn5uHytVQ3XH-ywKr91G7_dphowbHcah", notesId:"1iJ8TsMPuz7dezhupduR15W0b8DNtXU00", dppPdfs:[], dppVideos:[]},
    {num:4, title:"Storage Class", videoId:"1sLk-proh6qjQLw1E6ZPbDt7kVpkjmFQh", notesId:"1DC9xOZNPYm5PPbB9XN94_TTPdrQ3dFVC", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[], dppVideos:[] },
  { code:"CH-05", name:"Array & Pointer", lectures:[
    {num:1, title:"Pointer", videoId:"1qc3QRaLLPyJj5VjxgumwftjY5H-oa6qX", notesId:"1F2oxQGP78v66qlyu0AlVW0XsGmnzWskn", dppPdfs:[], dppVideos:[]},
    {num:2, title:"Array", videoId:"106XI83hbuwLZmexbHXpAYKw2DR6o9hD-", notesId:"1ckkbq1MOG1nFHm4ODzLoTSeyYmjrgsXx", dppPdfs:[], dppVideos:[]},
    {num:3, title:"Array 1-D", videoId:"1Gemq9BFM4XiH1KxW_tU13dzt66nukAsI", notesId:"1YrYomteCnks1wcEQQCQyge1xRALBtFjD", dppPdfs:[], dppVideos:[]},
    {num:4, title:"Array 2-D", videoId:"1NUU9qpgwr8PHvxwDJdP8g9HHrS6-8kQ6", notesId:"1_pe4yXFKH5qZNvfpLCOgCgHkL01E-j2s", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[], dppVideos:[] },
  { code:"CH-06", name:"String & Structure", lectures:[
    {num:1, title:"String", videoId:"1CYFmPDLPzS7Pv66FjFwJr9BQPuA8cT-S", notesId:"1pICti04fsKy5_CeqkjRWTlghySyF7V0Q", dppPdfs:[], dppVideos:[]},
    {num:2, title:"Structure & Union", videoId:"1eijvl4XoeR2OedFPshckFtdFgunuOfor", notesId:"17rfQ6cEMvGb0fWpD3PkqV0wdR3dD5WR_", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[], dppVideos:[] },
];}

function getFEMChapters() { return [
  { code:"CH-01", name:"Prerequisites of Engineering Mathematics", lectures:[
    {num:1, title:"Polynomial & Quadratic Equations", videoId:"1ZijNWec49EyqWjtudVsJnqgZ9S5YLaZY", notesId:"1ftiy43r32jwkF6zpRkYn8OYHU9GH_dtJ", dppPdfs:[], dppVideos:[]},
    {num:2, title:"Inequalities & Mod Function", videoId:"1U5VfEVh-ljO_9s7V9jcrRlgdnx1d3Pxz", notesId:"1p_FDA2osVmbiyu4J0yerk_0IeACPd55_", dppPdfs:[], dppVideos:[]},
    {num:3, title:"Logarithms", videoId:"19w4zSF7KidkQBLwjWfxE46OAG7QJ1loH", notesId:"15qXFeOOHMy1Q0dWr-i7dwWsEPeJjy6D4", dppPdfs:[], dppVideos:[]},
    {num:4, title:"Partial Fraction", videoId:"1JOJ_m7GUNgkWHqLMYl9h7cXyEYCTl9YS", notesId:"1EvPnvGbldu6OZHYPx4GpdwzmqaXAgQtt", dppPdfs:[], dppVideos:[]},
    {num:5, title:"Mensuration Area and Volume", videoId:"1p_DgVMfRRwmmQaifeyRizyADW7KmOS5U", notesId:"1iBnzVqehNN2GlZ8N4zR3K-Oy5vvc1k7n", dppPdfs:[], dppVideos:[]},
    {num:6, title:"Conic Section Circle Parabola Hyperbola", videoId:"13E_c0xIM4evCKQrCPNEIvQdvS1Njf7Qo", notesId:"10TypbzJT11upn3PneTNtYAY2iqzRGe0-", dppPdfs:[], dppVideos:[]},
    {num:7, title:"AP GP & AGP", videoId:"1EI9xVEllOgO2bxrjgAaGKAUjodbVinjF", notesId:"1nCcRsr-IE8hWQwqTaiEuUwu3klXZm2Q7", dppPdfs:[], dppVideos:[]},
    {num:8, title:"Binomial Theorem", videoId:"10M1EYxwzEy4KjEjQyUM7a35xqMQaFBD_", notesId:"1d8Wv7vlr78ixS0hmcnJr-fT8ip7sYKkQ", dppPdfs:[], dppVideos:[]},
    {num:9, title:"Vectors", videoId:"1k8K_fA0OE-7Nd1zH3igL4OUUYGRMRHrv", notesId:"1Tj6_vH2WsbFO1Y_hPQ8tOdUiPWJvL_J-", dppPdfs:[], dppVideos:[]},
    {num:10, title:"Complex Number", videoId:"1lX6EvxC4JeLUirFmrQEw5pb-gv6tz_lC", notesId:"1ofAxIjb0G_YBcBugjCqfMHxiPcYi57xb", dppPdfs:[], dppVideos:[]},
    {num:11, title:"Trigonometry", videoId:"18HzVRP2OwAxo4uCkumUovt8w6mEbRiem", notesId:"1jvY_LSv4L_kzr-7CAwQoorXpFLd0Oukb", dppPdfs:[], dppVideos:[]},
    {num:12, title:"Matrix", videoId:"1XxIck7pe5jnYILNZ-pRI70iQudaTKJG8", notesId:"1sUsBDX0rv2BlPv88CaXYtnSYEbntqd-Z", dppPdfs:[], dppVideos:[]},
    {num:13, title:"Determinant", videoId:"1Qd5OwBmcUyXDI2FCUbGoVubDGRoyE-NS", notesId:"1pUMieL6nmbpZeQUst9P1gNkVb91uOruH", dppPdfs:[], dppVideos:[]},
    {num:14, title:"Basics of Limits", videoId:"1gqEClpy4LLmAcnQ9Fw-gPCj0Oo-t5MN3", notesId:"1Oy7sGAgyyjnfUkJBoVRE9LO14vRHHa9R", dppPdfs:[], dppVideos:[]},
    {num:15, title:"Differentiation", videoId:"1KHhsh-3FYebnmgJp-9R3QxZ-mQGMiQN_", notesId:"19Es-uS2m6x0iMr9L6jzVLJMf3X8DuRSZ", dppPdfs:[], dppVideos:[]},
    {num:16, title:"Maxima and Minima", videoId:"1Tla7FYrW8Bhc6dqGFzZvzgepZ7FJ6SL7", notesId:"1cD2bMECNMwH37bEMZzdpt1dK4Ce6qqhK", dppPdfs:[], dppVideos:[]},
    {num:17, title:"Indefinite Integration", videoId:"1ZA1f4CuO97zPb6SXWvrL65UPvbNdzFPl", notesId:"1D4io7d-CAYVA1-55jw_Mk0_qtYRn1PrX", dppPdfs:[], dppVideos:[]},
    {num:18, title:"Definite Integration", videoId:"1QY3EKPMhyLdEKZ8MTJ_tFpf51W8iDp6p", notesId:"1QzYSxVL4Jd_sLMrBam7bZRFmh_P5Lm30", dppPdfs:[], dppVideos:[]},
    {num:19, title:"Application of Laplace Transformation", videoId:"1376KOoZVNcVm6U1fKmviobwH34qPLfCR", notesId:"1OgRXGoS1n-WhERSBFJr6_T2X4ToXdNPY", dppPdfs:[], dppVideos:[]},
    {num:20, title:"Linear Interpolation", videoId:"1Ehu7JDtwcfBMUiNiAxMyYYR9-eiW34kW", notesId:"1sbnrzRyrwrmZ1_wJmS-4jZPAF99BhY-V", dppPdfs:[], dppVideos:[]},
    {num:21, title:"PC & Probability", videoId:"13kRKTjEmVmTkRA4c1tpDFTaLWcr0ggvG", notesId:"1uQ13fRo0qrQt1_cNncBkHVnhqIuN4fB7", dppPdfs:[], dppVideos:[]},
    {num:22, title:"Percentage", videoId:"1dTrrjfqjSxLmhrTriyuYNqmETMGN2mAc", notesId:"1wwWxjK-Cd8gZjyIzJF9YsNBhvX2SPR2_", dppPdfs:[], dppVideos:[]},
    {num:23, title:"Average & Weighted Average", videoId:"1OqxR7hfGxAw4S6IHw6PpSfztxLG3w_7k", notesId:"1xVn5QGDfbciZkg-YR3VkfcW8YmKZi43Y", dppPdfs:[], dppVideos:[]},
    {num:24, title:"Set Theory", videoId:"1GLLnJlbOl9ZNq8RpCXVEmC4QMECuf4R_", notesId:"18dBs3dQX7mRM0AH8U7sjqF2wBeSFol4_", dppPdfs:[], dppVideos:[]},
    {num:25, title:"Recursive Relation", videoId:"1N2AWV19gYus4t_4KSLgliphWTEfVIni-", notesId:"1Y6Ltt4rwVD6heG8end1TkBZPku_foDrE", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[], dppVideos:[] },
];}

function getGAChapters() { return [
  { code:"CH-01", name:"Quantitative Aptitude", lectures:[
    {num:1, title:"Calendars", videoId:"1yttP88FKJgKEaVVgqpcSDNEeRzmhMKm-", notesId:"1Jg1ujr1pciOGP1pQ8kPWr039XJ9Ebq2k", dppPdfs:[{title:"QA — DPP 01 Calendar",id:"1FPbeCHsod4wZxcFWdu9o1vp-ilPEtoJz"},{title:"QA — DPP 01 Calendar Discussion Notes",id:"1GQCuUspS7_OqKEEwokFzV1NIBiyZPWrt"}], dppVideos:["108x_BwsndVHpysQTwFP1lBCTNvegVv8g"]},
    {num:2, title:"Clocks", videoId:"1FDbTi0caMmVdE5aM6BWyhzvNkqsvzxOZ", notesId:"10qp_uYeDZ0d-_LOMEHRmPsFSpss1XD2i", dppPdfs:[{title:"QA — DPP 02 Clock",id:"1quO33U_CjzS526oxG78Pr3la0tz4pX31"},{title:"QA — DPP 02 Clock Discussion Notes",id:"1YnteZA8x-AModG17th0wp5XmguggN6v1"}], dppVideos:["1FRoxFYALLV7yJnOM7JGDPL85sIV3ESaR"]},
    {num:3, title:"Average", videoId:"1GjWXqp6UZ_QD2f03u2kBV64YwJaM9Nsv", notesId:"1itgDgz24aqcSeDkvq8xs3OMp3FbvjCUB", dppPdfs:[], dppVideos:[]},
    {num:4, title:"Percentages", videoId:"1UD728KNTFQTyxopocePUTu3Haea-Fp4p", notesId:"1bX4aDcdbo_rNEZJ5AbwBDqu7EPae-sOf", dppPdfs:[{title:"QA — DPP 03 Percentage",id:"1ketFmb-UMQhcfSmukxmOjjaxyyOk7TKF"},{title:"QA — DPP 03 Discussion Notes",id:"1hWmbABNGgqf6t1SqGt2kvQ37SKZIkLF9"}], dppVideos:["1ik0By2zw2ag08fCxv1uND2FzAiCFvazI"]},
    {num:5, title:"Profit and Loss", videoId:"1mEaT6zxihRd_4oUHIlj_vwmlbMD9lxwO", notesId:"1AKomewLrpg9g_iuwzv__bv99QhJqj678", dppPdfs:[{title:"QA — DPP 04 Profit & Loss",id:"1XPO4EBXWWWOJz9c7HRFhyczhPmPsqdjw"},{title:"QA — DPP 04 Discussion Notes",id:"1ZVMhE2aBybTt215JbYLl7I5VVSQV-Qym"}], dppVideos:["1h7KTKQcOl3ZsyJUDImrQjideXUJx1WF5"]},
    {num:6, title:"Mixtures and Allegations", videoId:"1RPHLL97mwcKCT7oVXOsBafKpoO9MrkkX", notesId:"1gt-pMeP9FGOz5Ls2tHANIlILla3Wa28O", dppPdfs:[{title:"QA — DPP 05 Mixtures Alligations",id:"1m4CzCoQpQD-S90h-PlEvPsEaqqMlm9vD"},{title:"QA — DPP 05 Discussion Notes",id:"1yy09Wa7R6gkuGiyATZGuctoLhehmrtcK"}], dppVideos:["1xMpZJuD-yyqhaqiqFLlVJ3EEwljwUntF"]},
    {num:7, title:"Number System Part 01", videoId:"1862x2D8SZijJmfdeAzlyH156zaJlLaTu", notesId:"1HWzguICgNeSGsfAEiqv4frt96mjNY6pG", dppPdfs:[{title:"QA — DPP 06 Number System",id:"1_RWfbw6nS1jGQV3TZpt4a1akVEzDt6kS"},{title:"QA — DPP 06 Discussion Notes",id:"1BnGjni3U_EPDbl1dcTH5_qS124YToEh-"}], dppVideos:["1Wv7TqpNIDEeNNnjaYluFq4INOBazm1Os"]},
    {num:8, title:"Number System Part 02", videoId:"1E5Bb1Q1ZG5L5B23HJuuXsB-EU80g4R-z", notesId:"1rgQK4HILu89x8A8__zFFvWZQMS6qCc7e", dppPdfs:[{title:"QA — DPP 06 Number System",id:"1_RWfbw6nS1jGQV3TZpt4a1akVEzDt6kS"},{title:"QA — DPP 06 Discussion Notes",id:"1BnGjni3U_EPDbl1dcTH5_qS124YToEh-"}], dppVideos:["1Wv7TqpNIDEeNNnjaYluFq4INOBazm1Os"]},
    {num:9, title:"Counting Theory", videoId:"1J39B9CJTNDdYXfOq_UJYV3JQ5ipJ9i0H", notesId:"1B-_SMuxcy13HBgeXyZlnpRYe6k6N3SAI", dppPdfs:[], dppVideos:[]},
    {num:10, title:"Time and Work", videoId:"1OdvNDP6Pyw9b0fiKbBFih-ocrriQpGN6", notesId:"16nf0ErKarxDAMKEYrQS_2UaaIQSEOa9J", dppPdfs:[{title:"QA — DPP 07 Time & Work",id:"1BI7JKbqM_uX_ZS7z9iSHsh7J48akS87F"},{title:"QA — DPP 07 Discussion Notes",id:"1LM6su6JfMYdWbtCr6iiPlIQJYHym6_3A"}], dppVideos:["1V9X6m7YPkZTubHbWhPYLJ5Hb_PSIt9uc"]},
    {num:11, title:"Pipes and Cistern", videoId:"1hwT42moEnZH5V8KWQkkZE-iyHnaf8kIa", notesId:"1Y8EW21dJI8Neu2lxvgbIjOmhU_CQdpxh", dppPdfs:[{title:"QA — DPP 08 Pipes & Cistern",id:"1mmKk0d5W9iskG2edAF6oYVObCiEIY4s-"},{title:"QA — DPP 08 Discussion Notes",id:"1sVtvHQSvH95L69sINiVCrRb-j0s1aUYX"}], dppVideos:["18wj_xUqLuX3XPkCazUFdj7DuphhZEWfn"]},
    {num:12, title:"Time and Distance", videoId:"1giRQSd8dmYllnUTk6RSMVYCv39nvRFND", notesId:"1AbdhJRtDnx8Iid_1wgRH7ht3sWah1qXy", dppPdfs:[{title:"QA — DPP 09 Time and Distance",id:"1wFStERHNa79Q4WNMSux_XopZaE07Gavw"},{title:"QA — DPP 09 Discussion Notes",id:"10ljlaTn6NxEKOktk18hGbxDTCBoIbBka"}], dppVideos:["10-_rzi06pJ-jva7gV3_hHtgAf9cJcHum"]},
    {num:13, title:"Trains Boats and Races", videoId:"1c90vs0BQSbkAqwNZ23MtCqu9J_WN9tsk", notesId:"1MHhF61cs4Nzy4C7Osy0J7Ct6_fftvrwm", dppPdfs:[{title:"QA — DPP 10 Trains Boats & Races",id:"1MI6EoPyTDrHzAQIVj7cIb3Tu2jttafbT"},{title:"QA — DPP 10 Discussion Notes",id:"1u-n0MVDc7EACFsVlgYfW1UYKaN7_EBGm"}], dppVideos:["1Z3z6LWWjY8tIwAjqcXJbOabYEaUJRVgh"]},
    {num:14, title:"Data Interpretation", videoId:"1Cs0XGp0Ns_sHRtZTQfHLjaLTpoq52YPb", notesId:"1kBFAAa_fEbgGGQaamMapBXKkHMyCuQJP", dppPdfs:[{title:"QA — DPP 11 Data Interpretation",id:"1_089ppvfbv_jqteHFoX-JksxOIW0DKzM"},{title:"QA — DPP 11 Discussion Notes",id:"1PMcWDMQqdM9Ym2GxkSp2mk8GzyfUvjpL"}], dppVideos:["1erbNWP9DEz9Gj6FB6zylNHoOzwatfXW2"]},
    {num:15, title:"Mensuration", videoId:"1GvedXUOkCpJCVr2GljuDmZnU22r_yoSO", notesId:"11uZ62HHnKwCOHIRu8URYYBdaPyu1SazH", dppPdfs:[], dppVideos:[]},
    {num:16, title:"Interest (Pre-Recorded)", videoId:"1TmPHZQN2UeLWe5j3zqDco5-jU-49qllK", notesId:"1-Cr_8gwqtfmf7UvQw_9b2SXtv3yrKFs1", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[], dppVideos:[] },
  { code:"CH-02", name:"Analytical Aptitude", lectures:[
    {num:1, title:"Blood Relations (Pre-Recorded)", videoId:"1aKL3a3GSJ3QxHo_Lyub9PhmrdXVhEBye", notesId:"1HuLEaNgq2P-LHRIqTLyRQ48Pfhgt1NzH", dppPdfs:[{title:"Analytical — DPP 01 Blood Relations",id:"1NAHQaMXWLd2xg5IMWQb5csXUzyz4QAgC"},{title:"Analytical — DPP 01 Discussion Notes",id:"1gzvc7ALoD-ncFgLcsEE-Fz6pPt5PdoyZ"}], dppVideos:["1rgJHdCSeO7uycLdR5TTYBXgD_SDRC2nk"]},
    {num:2, title:"Coding Decoding and Directions", videoId:"1zf4H7lNwkLqGV_rcguu8TxVEa268-QOf", notesId:"1MRqv_y9suC80PLjeOh_z5gQzgA-bxqQj", dppPdfs:[{title:"Analytical — DPP 02 Coding Decoding & Directions",id:"1bb0EFz98UnjYXFxed_x9K4PCriaEmmpZ"},{title:"Analytical — DPP 02 Discussion Notes",id:"1TFQ5bDXkFmvGUksE10qJeblL6rJlrvo9"}], dppVideos:["1gqHBKJIfngx_WTXI-RkNJaDEjvzwyxB3"]},
    {num:3, title:"Arrangements and Ranking (Recorded)", videoId:"1CMVGoMfGYEN64PrTFwW5o-eeHtAFd460", notesId:"1llHxJmP7OfnrL1mzwxqf5ycYdnY2snWD", dppPdfs:[{title:"Analytical — DPP 03 Arrangements & Ranking",id:"14PojcY2Vfr-HhHJPSDl57bgkRw24MuOg"},{title:"Analytical — DPP 03 Discussion Notes",id:"15LbS8iVDVzcMhkNynJAkU-Rmx-spElzd"}], dppVideos:["15QxMYN7H26ROEgza9KApCmga10Wi6AgX"]},
    {num:4, title:"Problem Solving (Pre-recorded)", videoId:"1hmsN3l_jbeaLT8GxLX_Zv1Lc7v5yXCmZ", notesId:"1imMq8BJonh32-VxZZzGt2VtPaZlJMsUM", dppPdfs:[{title:"Analytical — DPP 04 Problem Solving",id:"1t-uXJsNrcgi_BJYyIRcFurAgT-_tuPKg"},{title:"Analytical — DPP 04 Discussion Notes",id:"1A9kbJRcJjG0_byfsXu4dWZX3KgR4rHAV"}], dppVideos:["1O4TYK3tqG9ApF4IVZB2l1p_w57Auez57"]},
    {num:5, title:"Cubes and Dices", videoId:"1iin2EuMhJ2rFzUg8r-5ITMonGrr50hLH", notesId:"1LLAY4SY-B5tMsauMPDc3c8O0l9WJrx3q", dppPdfs:[{title:"Analytical — DPP 05 Cubes and Dices",id:"1H_1p_SKKND-8--k01zTXcPOhGGNHVCQx"},{title:"Analytical — DPP 05 Discussion Notes",id:"1BS2n_DYtVWUxIwhUTK_T6tvY3cqHCtzY"}], dppVideos:["1ecrQZnUWj2aTA0Mjg8tRV6fR7oMWU3PU"]},
    {num:6, title:"Venn Diagrams", videoId:"1dRTSmBE2JGS71JX6YAnKQOALld3oqqM3", notesId:"1tOHtMvRH_DQABV_OdyixexrDv0inwb4Y", dppPdfs:[{title:"Analytical — DPP 06 Venn Diagrams",id:"1q58k7QZPh-YbqnnAXwpUJT8yaLd63qQY"},{title:"Analytical — DPP 06 Discussion Notes",id:"1creXYZO-W1jMiE6SlaEp2Dhyl7_MMu7V"}], dppVideos:["1UC4SC6beBTR73s2eH_4XBOyZv0Z79C_z"]},
  ], dppPdfs:[], dppVideos:[] },
  { code:"CH-03", name:"Spatial Aptitude", lectures:[
    {num:1, title:"Formation of Images", videoId:"1itxJmS858JjcVTC1LhFPr0DFOiOKQZeD", notesId:"11t9P9lRQTrQYnnHcZ8nkRENMagGdWeWD", dppPdfs:[{title:"Spatial — DPP 01 Formation of Images",id:"1dtOOvrP0oCO0Yz_TZCestymYNhuttFQI"},{title:"Spatial — DPP 01 Discussion Notes",id:"1QyB8JZ4zov5is0I0L1LVLd9BYEcgBmll"}], dppVideos:["15-BEqVRcfDVSP-y0lfajGY7U130YKD2d"]},
    {num:2, title:"Paper Folding and Cutting", videoId:"1Qie8Wix48urvqXu1JFpg0SOOtwea9-6a", notesId:"1iBQIhqfVmiXF6PJRciYFc8vBXbJanrhm", dppPdfs:[{title:"Spatial — DPP 02 Paper Folding and Cutting",id:"19Oxm7ZvqWsLbMCd3GAnZTY2fVsQRXkav"},{title:"Spatial — DPP 02 Discussion Notes",id:"1WsBPtg0F8j9XqKiewedLDbAyztmMsc7u"}], dppVideos:["1SwEaEsSaK_r2mWQcWzURpu4_pw5OMZv8"]},
  ], dppPdfs:[], dppVideos:[] },
];}

function getVAChapters() { return [
  { code:"CH-01", name:"Parts of Speech", lectures:[
    {num:1, title:"Parts of Speech Part 01 (Recorded)", videoId:"1K1TUNWI7ODGUaCI3cPblcIwXml8voEyd", notesId:"1Aho3IgdhtJvq5zB5g8eRDuehCTQ-I8oM", dppPdfs:[], dppVideos:[]},
    {num:2, title:"Parts of Speech Part 02 (Recorded)", videoId:"1oC8ebIstHBVjd75jDW5RaRbh7IbHyqJP", notesId:"1-LBnXkyagR3s5cK3fp5B-3cISmz8-MZa", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[], dppVideos:[] },
  { code:"CH-02", name:"Vocabulary", lectures:[
    {num:1, title:"Vocabulary Part 01 (Recorded)", videoId:"1Gx__I4O5ncND4fcfMrJ-Q3Gp_nEJj4ZA", notesId:"1mYSFmZB3ohLnXbU0otDtScpPakQwT3En", dppPdfs:[], dppVideos:[]},
    {num:2, title:"Vocabulary Part 02 (Recorded)", videoId:"1LuYi0Ko7ggFEFP7XGBS7MnohX-3Vw4EH", notesId:"1kCHuwzCQwa2osCAo3z-C6PsHWR3gf8bh", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[], dppVideos:[] },
  { code:"CH-03", name:"Reading Comprehension & Miscellaneous", lectures:[
    {num:1, title:"Reading Comprehension One Shot (Recorded)", videoId:"1NyqhUhgcbBeU0yhiwojx8J8m-XBBmqcu", notesId:"14rfPiu_cZm-5ZYGVL2ZJkgt4EPVDTB2A", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[
    {title:"Reading Comprehension — DPP 01", id:"1WCkgsUyexcCQ6G5RWiK430n4P6OXm7Oh"},
    {title:"Reading Comprehension — DPP 01 Discussion Notes", id:"1YzcLnokwgpH0BgCadI2fV4IxTtkCauuJ"},
  ], dppVideos:["1hXjcwfXyTTyfiSIHIgMbLauA3m8SnpqQ"] },
];}

function getBCSChapters() { return [
  { code:"CH-01", name:"Basics of Computer System", lectures:[
    {num:1, title:"Components of Computer (Recorded)", videoId:"1VuQLCUpX9PII28d1s00pwEsdqApfrjHF", notesId:"1xegSGvjDn6yqAWBnYeJ_HX4zjPV1geEs", dppPdfs:[], dppVideos:[]},
    {num:2, title:"How a Computer Works (Recorded)", videoId:"19da7g_6nuarze4mJ9wJFJ5v38rVbjM9a", notesId:"1zVL_KuZpFMKLO2MMpBuoSNYQJHAhbt9e", dppPdfs:[], dppVideos:[]},
    {num:3, title:"Data in Computer System (Recorded)", videoId:"14wlR0giem8fIIL1IVs-8LRRCdovHOe9k", notesId:"19TNQzGGMoyL_PE3M0YvUn2ea4WRznLcN", dppPdfs:[], dppVideos:[]},
    {num:4, title:"Number System (Recorded)", videoId:"10k92QoTE2EfpJ561cTQ_K-4PmFzqdJ0d", notesId:"1q9_Bz7eokYBOMq8nD2Ea8Na4bBZWhyuV", dppPdfs:[], dppVideos:[]},
    {num:5, title:"Binary and Power of 2s (Recorded)", videoId:"1xX-T11IIwIXWrgbB1kHbP9p8CiFc-UFQ", notesId:"1Fud3a1U-hhVHt-LSKd21iphXo-Ebk8_E", dppPdfs:[], dppVideos:[]},
    {num:6, title:"Units & Conversions (Recorded)", videoId:"14d5O-6fB6oCJTYdzQs_U59it0GTLSt0I", notesId:"1fPQENxdefipO3QwUQ8kx_VkF_q7kSQS2", dppPdfs:[], dppVideos:[]},
    {num:7, title:"Various Terminologies (Recorded)", videoId:"1TXp0aDr1acXNC8FNNXkUyO4UHQscB3XD", notesId:"1pmycrNeVU2aaj8w1XdNQKDKbOS4r_bVr", dppPdfs:[], dppVideos:[]},
    {num:8, title:"Memory System (Recorded)", videoId:"1bc20THvzKG8HcXBmXtLcgNeJeW3XxPxq", notesId:"14HKOKfc5QvC02DUMtP-dFTYqhpofUQQ9", dppPdfs:[], dppVideos:[]},
    {num:9, title:"Basics of Operating System (Recorded)", videoId:"1ikMCoOYOpKGL5-BRHN6Q0Wfx250b-tuy", notesId:"1ZJJ-8yQ4WEkQh_dMbMIXj_V9CCInj1jU", dppPdfs:[], dppVideos:[]},
    {num:10, title:"Basics of Data Structures (Extra/Recorded)", videoId:"14N3GUOTqDizGWho-R_7rLYOzfVT9IN5M", notesId:"1Z22whAuUwNZa0iOBjBVh34XV55p44gAm", dppPdfs:[], dppVideos:[]},
  ], dppPdfs:[], dppVideos:[] },
];}


// ════════════════════════════════════
