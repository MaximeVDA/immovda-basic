const properties = [
  {
    id: 1,
    title: "Appartement",
    is_active: true,
    description:
        "Superbe appartement lumineux au 2ème étage, idéalement situé dans un quartier animé proche des institutions UE et du parc Léopold.\n" +
        "Transports, commerces et cafés à deux pas pour un quotidien pratique et agréable.\n" +
        "Confort moderne avec double vitrage, chaudière individuelle gaz, plancher vitrifié et cuisine neuve.\n" +
        "Un bien soigné qui séduira les habitants en quête de charme urbain à Ixelles.\n",
    price: "1150 €/mois",
    img_principale: "11-rue-wiertz-00.webp",
    img_folder: "./img/11-rue-wiertz/",
    images: [
        "11-rue-wiertz-00.webp",
        "11-rue-wiertz-01.webp",
        "11-rue-wiertz-bureau_00001.jpg",
        "11-rue-wiertz-bureau_00002.jpg",
        "11-rue-wiertz-bureau_00003.jpg",
        "11-rue-wiertz-bureau_00004.jpg",
        "11-rue-wiertz-bureau_00005.jpg",
        "11-rue-wiertz-bureau_00006.jpg"
    ],
    location: "Rue Wiertz 11, 1050 Ixelles"
  },
  {
    id: 2,
    title: "6 studios de post production",
    is_active: true,
    description:
        "Ensemble professionnel de post-production offrant une surface modulable et une visibilité idéale à Ixelles.\n" +
        "117 m² au 1er étage, 147 m² au rez-de-chaussée et 220 m² d’atelier dédié pour studio principal, bureau de direction, sanitaires et accueil.\n" +
        "Configuration flexible pour des équipes créatives à la recherche d’un emplacement performant.\n" +
        "Opportunité rare pour un projet audiovisuel ou un pôle de production.\n",
    price: "4200 €/mois",
    img_principale: "13-rue-wiertz-05.webp",
    img_folder: "./img/13-rue-wiertz/",
    images: [
        "13-rue-wiertz-01.webp",
        "13-rue-wiertz-02.webp",
        "13-rue-wiertz-04.webp",
        "13-rue-wiertz-05.webp",
        "13-rue-wiertz-06.webp",
        "13-rue-wiertz-07.webp",
        "13-rue-wiertz-08.webp",
        "13-rue-wiertz-09.webp",
        "13-rue-wiertz-10.webp",
        "13-rue-wiertz-plan-1er.webp",
        "13-rue-wiertz-plan-rdc.webp",
        "13-rue-wiertz-plan.webp",
        "13-rue-wiertz-toit.webp"
    ],
    location: "Rue Wiertz 13, 1050 Ixelles"
  },
  {
    id: 3,
    title: "Bureaux avec module de 10 chambres",
    is_active: false,
    description:
        "Bureaux haut de gamme de 360 m², conçus pour une utilisation professionnelle efficace et modulable.\n" +
        "Deux plateaux de 180 m² offrent de grands espaces de travail et un plateau sanitaire/douches séparé.\n" +
        "Patio couvert apportant luminosité et confort pour les employés et visiteurs.\n" +
        "Possibilité de collocation pour optimiser les coûts et développer une activité en commun.\n" +
        "Chauffage haute performance pour un usage professionnel en toute saison.\n",
    price: "2800 €/mois",
    img_principale: "32-rue-drootbeek-chassis-02.webp",
    img_folder: "./img/32-rue-drootbeek/",
    images: [
        "32-rue-drootbeek-02.webp",
        "32-rue-drootbeek-03.webp",
        "32-rue-drootbeek-04.webp",
        "32-rue-drootbeek-05.webp",
        "32-rue-drootbeek-06.webp",
        "32-rue-drootbeek-07.webp",
        "32-rue-drootbeek-08.webp",
        "32-rue-drootbeek-09.webp",
        "32-rue-drootbeek-10.webp",
        "32-rue-drootbeek-11.webp",
        "32-rue-drootbeek-12.webp",
        "32-rue-drootbeek-13.webp",
        "32-rue-drootbeek-chassis-01.webp",
        "32-rue-drootbeek-chassis-02.webp",
        "32-rue-drootbeek-chassis-03.jpeg.webp",
        "32-rue-drootbeek-plan-01.webp",
        "32-rue-drootbeek-plan-02.webp"
    ],
    location: "Rue Drootbeek 32, 1020 Bruxelles"
  },
  {
    id: 4,
    title: "Maison et/ou bureau (à l’avant)",
    is_active: false,
    description:
        "Propriété polyvalente de 650 m² offrant un usage commercial en façade et un espace logistico-administratif à l’arrière.\n" +
        "Deux portes sectionnelles et une cour intérieure sécurisée pour un accès fluide.\n" +
        "Grande zone arrière aménageable en entrepôt, salle de réunion ou stockage.\n" +
        "Un emplacement stratégique pour une activité mixte bureau/stockage.\n" +
        "3400 €/mois + taxes précompte immobilier\n",
    price: "3400 €/mois",
    img_principale: "237-rue-de-moorslede-01.webp",
    img_folder: "./img/237-rue-de-moorslede/",
    images: [
        "237-rue-de-moorslede-01.webp",
        "237-rue-de-moorslede-02.webp",
        "237-rue-de-moorslede-03.webp",
        "237-rue-de-moorslede-04.webp",
        "237-rue-de-moorslede-05.webp",
        "237-rue-de-moorslede-06.webp",
        "237-rue-de-moorslede-07.webp",
        "237-rue-de-moorslede-08.webp",
        "237-rue-de-moorslede-09.webp",
        "237-rue-de-moorslede-10.webp",
        "237-rue-de-moorslede-11.webp",
        "237-rue-de-moorslede-chassis-02.webp",
        "237-rue-de-moorslede-chassis.webp"
    ],
    location: "Rue de Moorslede 237, 1020 Bruxelles"
  },
  {
    id: 5,
    title: "Dépôt + Parking",
    is_active: true,
    description:
        "Dépôt de 480 m² avec étage en front de rue, idéal pour stockage, logistique ou atelier.\n" +
        "Situé dans un zoning stratégique aux portes sud de Bruxelles, avec gardiennage pour plus de sérénité.\n" +
        "Possibilité d’extension pour développer votre activité.\n" +
        "Parking complémentaire de 230 m² disponible pour véhicules ou matériel (optionnel).\n",
    price: "2300 €/mois",
    img_principale: "250-252-rue-bollinckx-05.webp",
    img_folder: "./img/250-252-rue-bollinckx/",
    images: [
        "250-252-rue-bollinckx-01.webp",
        "250-252-rue-bollinckx-02.webp",
        "250-252-rue-bollinckx-03.webp",
        "250-252-rue-bollinckx-04.webp",
        "250-252-rue-bollinckx-05.webp",
        "250-252-rue-bollinckx-07.webp",
        "250-252-rue-bollinckx-08.webp",
        "250-252-rue-bollinckx-09.webp"
    ],
    documents: [
        "brochure_250_rue_bollinckx.pdf"
    ],
    doc_folder: "./pdf/250-252-rue-bollinckx/",
    location: "Rue Bollinckx 252, 1070 Drogenbos"
  },
  {
    id: 6,
    title: "???",
    is_active: false,
    description:
        "Immeuble rare en cœur de Saint-Josse, offrant un potentiel commercial ou mixte attractif.\n" +
        "Emplacement central proche transports, commerces et services, idéal pour un projet locatif ou professionnel.\n" +
        "Surface modulable et belles opportunités de valorisation sur un secteur en demande.\n",
    price: "Prix sur demande",
    img_principale: "52-rue-du-méridien-01.jpg",
    img_folder: "./img/52-rue-du-méridien/",
    images: [
        "52-rue-du-méridien-01.jpg"
    ],
    location: "Rue du Méridien 52, 1210 Saint-Josse-ten-Noode"
  }
];

const grid = document.getElementById("propertyGrid");

properties.filter(p => p.is_active).forEach(p => {
  grid.innerHTML += `
    <div class="col-md-4 mb-4">
      <div class="card shadow-sm property-card h-100">
        <img src="${p.img_folder}${p.img_principale}" class="card-img-top" alt="${p.title} à ${p.location}" loading="lazy">
        <div class="card-body d-flex flex-column justify-content-between">
          <div>
            <h5>${p.title}</h5>
            <p>${p.location}</p>
            <strong>${p.price}</strong>
          </div>
          <a href="property.html?id=${p.id}" class="btn btn-primary mt-3">Voir détails</a>
        </div>
      </div>
    </div>
  `;
});