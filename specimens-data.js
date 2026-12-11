/* ============================================================
   Données des spécimens.
   Pour ajouter un scan : copie un objet, change l'id (unique),
   et mets à jour les chemins vers tes fichiers .spz / photos.
   ============================================================ */

const SPECIMENS = [
  {
    id: "01",
    name: "La cétoine dorée",
    latin: "Cetoniinae",
    family: "Scarabaeidae",
    thumb: "assets/photos/argente.png",
    splat: "assets/models/specimen_arg.spz",
    description: "Reconstruction par Gaussian Splatting réalisée à partir d'une série de prises de vue macro. Le modèle restitue la texture de la carapace et les reflets métalliques propres à l'espèce.",
    facts: {
      "Scan": "237.2K points SPZ",
      "Taille": "2 cm",
      "Capture": "1440 photos",
      "Images stackées": "185 photos",
    },
    gallery: [
  {
    title: "Macrophotographie",
    items: [
      { src: "assets/photos/magnificationx/argente_macro_x2.jpg", label: "×2.5" },
      { src: "assets/photos/magnificationx/argente_macro_x4.jpg", label: "×3.5" },
      { src: "assets/photos/magnificationx/argente_macro_x3.jpg", label: "×3.5" }
    ]
  },
  {
    title: "Photos stackées",
    items: [
      "assets/photos/full_stacked/arg_full1.jpg",
      "assets/photos/full_stacked/arg_full2.jpg",
      "assets/photos/full_stacked/arg_full3.jpg"
    ]
  },
  {
    title: "Rendu Gaussian Splatting",
    items: [
      "assets/photos/ply_screen/argente_cote.png",
      "assets/photos/ply_screen/argente_quart2.png",
      "assets/photos/ply_screen/argente_haut.png"
    ]
  }
]
  },
  {
    id: "02",
    name: "Lonicorne tacheté",
    latin: "Coleoptera",
    family: "Cerambycidae",
    thumb: "assets/photos/pattes_fines.png",
    splat: "assets/models/specimen_lp.spz",
    description: "Reconstruction par Gaussian Splatting réalisée à partir d'une série de prises de vue macro. Le modèle restitue la texture de la carapace et les reflets métalliques propres à l'espèce.",
    facts: {
      "Scan": "375.6K points",
      "Capture": "3650 photos",
      "Images stackées": "360 photos",
    },
    gallery: [
  {
    title: "Macrophotographie",
    items: [
      { src: "assets/photos/magnificationx/lp_macro_x2.jpg", label: "×2.5" },
      { src: "assets/photos/magnificationx/lp_macro_x4.jpg", label: "×3.5" },
      { src: "assets/photos/magnificationx/lp_macro_x3.jpg", label: "×3.5" }
    ]
  },
  {
    title: "Photos stackées",
    items: [
      "assets/photos/full_stacked/lp_full1.jpg",
      "assets/photos/full_stacked/lp_full2.jpg",
      "assets/photos/full_stacked/lp_full3.jpg"
    ]
  },
  {
    title: "Rendu Gaussian Splatting",
    items: [
      "assets/photos/ply_screen/specimen_lp_cote.png",
      "assets/photos/ply_screen/specimen_lp_haut.png",
      "assets/photos/ply_screen/render_fin_bas.png"
    ]
  }
]
  },
  {
    id: "03",
    name: "Guêpe",
    latin: "Cetonia aurata",
    family: "Cetoniinae",
    thumb: "assets/photos/guepe.png",
    splat: "assets/models/specimen_guepe.spz",
    description: "Reconstruction par Gaussian Splatting réalisée à partir d'une série de prises de vue macro. Le modèle restitue les ailes, les poils et même son pollen sur la patte arrière !",
    facts: {
      "Scan": "481K points SPZ",
      "Capture": "3600 photos",
      "Images stackées": "358 photos",
    },
    gallery: [
  {
    title: "Macrophotographie",
    items: [
      { src: "assets/photos/magnificationx/guepe2_macro_x2.jpg", label: "×2" },
      { src: "assets/photos/magnificationx/guepe_macro_x2.jpg", label: "×2.5" },
      { src: "assets/photos/magnificationx/guepe_macro_x4.jpg", label: "×4" }
    ]
  },
  {
    title: "Photos stackées",
    items: [
      "assets/photos/full_stacked/guepe_full1.jpg",
      "assets/photos/full_stacked/guepe_full2.jpg",
      "assets/photos/full_stacked/guepe_full3.jpg"
    ]
  },
  {
    title: "Rendu Screen Gaussian Splatting (low)",
    items: [
      "assets/photos/ply_screen/guepe_bas.png",
      "assets/photos/ply_screen/guepe_cote.png",
      "assets/photos/ply_screen/guepe_haut.png",
    ]
  }
]
 
  },
  {
    id: "04",
    name: "Longicorne africain",
    latin: "Sternotomis pulchra",
    family: "Cerambycidae",
    thumb: "assets/photos/turquoise.png",
    splat: "assets/models/specimen_turq.spz",
    description: "Reconstruction par Gaussian Splatting réalisée à partir d'une série de prises de vue macro. Le modèle restitue la texture, les colorations et poussières/saletées présentent sur l'espèce.",
    facts: {
      "Scan": "3.36M points en PLY vs 347.3K SPZ",
      "Capture": "1260 photos",
      "Images stackées": "390 photos"
    },
    gallery: [
  {
    title: "Macrophotographie",
    items: [
      { src: "assets/photos/magnificationx/turq_macro_x4.jpg", label: "×4" },
      { src: "assets/photos/magnificationx/turq2_macro _x2.jpg", label: "×2" },
      { src: "assets/photos/magnificationx/turq_macro_x2.jpg", label: "×2" },
    ]
  },
  {
    title: "Photos stackées",
    items: [
      "assets/photos/full_stacked/turq_full1.jpg",
      "assets/photos/full_stacked/turq_full2.jpg",
      "assets/photos/full_stacked/turq_full3.jpg"
    ]
  },
  {
    title: "Rendu Screen Gaussian Splatting (low)",
    items: [
      "assets/photos/ply_screen/turquoise_bas1.png",
      "assets/photos/turquoise.png",
      "assets/photos/ply_screen/turquoise_haut.png"
    ]
  }
]
  },
  {
    id: "05",
    name: "Bourdon",
    latin: "Bombus",
    family: "Apidae",
    thumb: "assets/photos/bourdon.png",
    splat: "assets/models/specimen_bourdon.spz",
    description: "Reconstruction par Gaussian Splatting réalisée à partir d'une série de prises de vue macro. Le modèle restitue les ailes, les poils propres à l'espèce, elle présente quelques soucis au niveau de l'intersection de la tige qui fixe l'insecte et les ailes (à refaire).",
    facts: {
      "Scan": "734.9K points PLY vs 319.6K SPZ",
      "Capture": "1441 photos",
      "Images stackées": "180 photos"
    },
    
    gallery: [
  {
    title: "Macrophotographie",
    items: [
      { src: "assets/photos/magnificationx/bourdon_macro_x2.jpg", label: "×2" },
      { src: "assets/photos/magnificationx/bourdon_macro_x3.jpg", label: "×3" },
      { src: "assets/photos/magnificationx/bourdon_macro_x4.jpg", label: "×4" }
    ]
  },
  {
    title: "Photos stackées",
    items: [
      "assets/photos/full_stacked/bourdon_full1.jpg",
      "assets/photos/full_stacked/bourdon_full2.jpg",
      "assets/photos/full_stacked/bourdon_full3.jpg"
    ]
  },
  {
    title: "Rendu Screen Gaussian Splatting (low)",
    items: [
      "assets/photos/ply_screen/bourdon_face.png",
      "assets/photos/ply_screen/bourdon_quart.png",
      "assets/photos/ply_screen/bourdon_cote.png"
    ]
  }
]
  },
  {
    id: "06",
    name: "Papillon",
    latin: "Lepidoptera",
    family: "Nymphalidae",
    thumb: "assets/photos/papillon2.png",
    splat: "assets/models/specimen_papillon.spz",
    description: "Reconstruction par Gaussian Splatting réalisée à partir d'une série de prises de vue macro. Le modèle restitue les ailes, les poils et les colorations.",
    facts: {
      "Scan": "766.7K points PLY vs 701K SPZ",
      "Capture": "4320 photos",
      "Images stackées": "114 photos"
    },
    gallery: [
  {
    title: "Macrophotographie",
    items: [
      { src: "assets/photos/magnificationx/pap1_mag2.jpg", label: "×2" },
      { src: "assets/photos/magnificationx/pap2_mag4.jpg", label: "×3" },
      { src: "assets/photos/magnificationx/pap3_mag4.jpg", label: "×3" }
    ]
  },
  {
    title: "Photos stackées",
    items: [
      "assets/photos/full_stacked/pap_full1.jpg",
      "assets/photos/full_stacked/pap_full2.jpg",
      "assets/photos/full_stacked/pap_full3.jpg"
    ]
  },
  {
    title: "Rendu Screen Gaussian Splatting (low)",
    items: [
      "assets/photos/ply_screen/papillon_cote.png",
      "assets/photos/ply_screen/papillon_bas.png",
      "assets/photos/ply_screen/papillon3.png"
    ]
  }
]
  },

   {
    id: "07",
    name: "Scarabée-cerf",
    latin: "Coleoptera",
    family: "Lucanidae",
    thumb: "assets/photos/scarabe_p.png",
    splat: "assets/models/specimen_s.spz",
    description: "Reconstruction par Gaussian Splatting réalisée à partir d'une série de prises de vue macro. Le modèle restitue la carapace(à refaire).",
    facts: {
      "Scan": "734.9K points PLY vs 319.6K SPZ",
      "Capture": "1620 photos",
      "Images stackées": "223 photos"
    },
    gallery: [
  {
    title: "Macrophotographie",
    items: [
      { src: "assets/photos/magnificationx/sca_macro_x2_res.jpg", label: "×2" },
      { src: "assets/photos/magnificationx/scarabe_macro_x3.jpg", label: "×3" },
      { src: "assets/photos/magnificationx/sca2_macro_x2.jpg", label: "×3" }
    ]
  },
  {
    title: "Photos stackées",
    items: [
      "assets/photos/full_stacked/scarabe_full1.jpg",
      "assets/photos/full_stacked/scarabe_full2.jpg",
      "assets/photos/full_stacked/scarabe_full3.jpg"
    ]
  },
  {
    title: "Rendu Screen Gaussian Splatting (low)",
    items: [
      "assets/photos/ply_screen/scarabe.png",
      "assets/photos/ply_screen/scarabe_bas.png",
      "assets/photos/scarabe_p.png"
    ]
  }
]
  },

  {
    id: "08",
    name: "Erotylidae",
    latin: "Coleoptera",
    family: "Megalodacne",
    thumb: "assets/photos/orange.png",
    splat: "assets/models/specimen_or.spz",
    description: "Reconstruction par Gaussian Splatting réalisée à partir d'une série de prises de vue macro. Le modèle restitue la texture de la carapace et les reflets métalliques propres à l'espèce.",
    facts: {
      "Scan": "1M points PLY vs 99.7K SPZ",
      "Capture": "2880 photos",
      "Images stackées": "230 photos"
    },
    gallery: [
  {
    title: "Macrophotographie",
    items: [
      { src: "assets/photos/magnificationx/orange_macro_x2.jpg", label: "×2" },
      { src: "assets/photos/magnificationx/orange_macro_x2.5.jpg", label: "×2.5" },
      { src: "assets/photos/magnificationx/orange_macro_x4.jpg", label: "×4" }
    ]
  },
  {
    title: "Photos stackées",
    items: [
      "assets/photos/full_stacked/or_full1.jpg",
      "assets/photos/full_stacked/or_full2.jpg",
      "assets/photos/full_stacked/or_full3.jpg"
    ]
  },
  {
    title: "Rendu Screen Gaussian Splatting (low)",
    items: [
      "assets/photos/ply_screen/orange_face.png",
      "assets/photos/ply_screen/orange_cote.png",
      "assets/photos/ply_screen/orange_bas.png"
    ]
  }
]
  }
  
];
