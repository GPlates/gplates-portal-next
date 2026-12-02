// Content for the landing page (src/app/page.tsx).

export type AppCategory = 'dataset' | 'reconstruction' | 'tool';

export type PortalApp = {
  name: string;
  url: string;
  iconUrl: string;
  infoUrl: string;
  category: AppCategory;
};

export type Person = { name: string; title: string; work: string; url: string; photoUrl: string };

/** featured sponsors are shown on the first row of logos. */
export type Sponsor = { name: string; description: string; logoUrl: string; url: string; featured?: boolean };

export const appCategories: { id: AppCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'dataset', label: 'Global datasets' },
  { id: 'reconstruction', label: 'Reconstructions' },
  { id: 'tool', label: 'Tools & services' },
];

export const apps: PortalApp[] = [
  { name: 'Vertical Gravity Gradient Grid', url: '/cesium/', iconUrl: '/img/vgg-icon.png', infoUrl: '/portal/vertical_gravity_gradient', category: 'dataset' },
  { name: 'Gravity Anomaly Grid Reconstruction', url: '/cesium/?view=VGG-R', iconUrl: '/img/vggr-icon.png', infoUrl: '/portal/vertical_gravity_gradient_reconstruction/', category: 'reconstruction' },
  { name: 'Seafloor Lithology', url: '/cesium/?view=seabed', iconUrl: '/img/seabed-icon.png', infoUrl: '/portal/seafloor/', category: 'dataset' },
  { name: 'Rodinia Reconstruction', url: '/cesium/?view=Rodinia', iconUrl: '/img/rodinia-icon.png', infoUrl: '/portal/rodinia/', category: 'reconstruction' },
  { name: 'EMAG2 Magnetic Anomaly Grid', url: '/cesium/?view=EMAG2_V2', iconUrl: '/img/emag2-icon.png', infoUrl: '/portal/emag2/', category: 'dataset' },
  { name: 'EMAG2 Reconstruction', url: '/cesium/?view=EMAG2', iconUrl: '/img/emag2-reconstruction-icon.png', infoUrl: '/portal/emag2_reconstruction/', category: 'reconstruction' },
  { name: 'SRTM15 Topography', url: '/cesium/?view=topo15', iconUrl: '/img/topo15-icon.png', infoUrl: '/portal/srtm15/', category: 'dataset' },
  { name: 'Dynamic Topography', url: '/portal/dt/', iconUrl: '/img/topography-icon.png', infoUrl: '/portal/dynamic_topography', category: 'reconstruction' },
  { name: 'GPlates Web Service', url: 'https://gwsdoc.gplates.org/', iconUrl: '/img/gplates-web-service-360x270.png', infoUrl: '', category: 'tool' },
  { name: 'Magnetic Picks', url: '/cesium/?view=GSFML', iconUrl: '/img/gsfml-icon.png', infoUrl: '/portal/gsfml/', category: 'dataset' },
  { name: 'Geology', url: '/cesium/?view=Geology', iconUrl: '/img/geology-icon.png', infoUrl: '/portal/geology/', category: 'dataset' },
  { name: 'Geology Reconstruction', url: '/cesium/?view=GeologyR', iconUrl: '/img/geology-r-icon.png', infoUrl: '/portal/geology/', category: 'reconstruction' },
  { name: 'PyGPlates Notebooks', url: 'https://github.com/GPlates/pygplates-tutorials#readme', iconUrl: '/img/pygplates-teaching-360x270.png', infoUrl: '', category: 'tool' },
  { name: 'Rift Velocity', url: '/cesium/?view=rift_v', iconUrl: '/img/rift_v_icon-360x270.jpg', infoUrl: '', category: 'reconstruction' },
  { name: 'Extinct Ridges', url: '/cesium/?view=ExRidges', iconUrl: '/img/ExRidges-360x270.png', infoUrl: '/portal/ExRidges', category: 'dataset' },
  { name: 'Age Grids', url: '/cesium/?view=AgeGrid', iconUrl: '/img/agegrid-icon.png', infoUrl: '/portal/agegrid_reconstruction', category: 'reconstruction' },
  { name: 'Present-day Age Grid', url: '/cesium/?view=AgeGridP', iconUrl: '/img/agegrid-p-360x270.png', infoUrl: '/portal/present_day_agegrid', category: 'dataset' },
  { name: 'Contourites', url: '/cesium/?view=contourites', iconUrl: '/img/contourites-360x270.png', infoUrl: 'https://www.earthbyte.org/controls-on-the-global-distribution-of-contourite-drifts-insights-from-an-eddy-resolving-ocean-model/', category: 'dataset' },
  { name: 'Rift Obliquity', url: '/cesium/?view=rift_ov', iconUrl: '/img/rift_ov_icon_360x270.jpg', infoUrl: '', category: 'reconstruction' },
  { name: 'Deep Biosphere', url: '/cesium/?view=Biosphere', iconUrl: '/img/biosphere-icon-360x270.png', infoUrl: '/portal/biosphere/', category: 'dataset' },
  { name: 'Bouguer and Isostatic Gravity Anomalies', url: '/cesium/?view=WGM2012', iconUrl: '/img/WGM2012-icon-360x270.png', infoUrl: 'https://www.earthbyte.org/world-gravity-map/', category: 'dataset' },
  { name: 'Polymetallic Nodules', url: '/cesium/?view=Polymetallic_Nodules', iconUrl: '/img/nodules-icon-360x270.png', infoUrl: '/portal/polymetallic_nodules/', category: 'dataset' },
  { name: 'Abyssal Hills', url: '/cesium/?view=abyssal_hills', iconUrl: '/img/abyssal-hill-icon-360x270.png', infoUrl: 'https://www.earthbyte.org/identifying-characteristic-and-anomalous-mantle-from-the-complex-relationship-between-abyssal-hill-roughness-and-spreading-rates/', category: 'dataset' },
  { name: 'Topography Reconstruction', url: '/cesium/?view=topo_recon', iconUrl: '/img/topo-recon-360x270.png', infoUrl: '', category: 'reconstruction' },
  { name: 'Global Lithological Map', url: '/cesium/?view=global_lithological_map', iconUrl: '/img/global-lithological-map-360x270.png', infoUrl: 'https://agupubs.onlinelibrary.wiley.com/doi/full/10.1029/2012GC004370', category: 'dataset' },
  { name: 'Spreading Parameters', url: '/cesium/?view=spreading_parameters', iconUrl: '/img/spread-parameters-icon-360x270.png', infoUrl: 'https://www.earthbyte.org/a-global-dataset-of-present-day-oceanic-crustal-age-and-seafloor-spreading-parameters/', category: 'dataset' },
  { name: 'PaleoDEM', url: '/cesium/?view=PaleoDEM', iconUrl: '/img/paleo-DEM-360x270.png', infoUrl: 'https://www.earthbyte.org/paleodem-resource-scotese-and-wright-2018/', category: 'reconstruction' },
  { name: 'Crustal And Lithospheric Thickness', url: '/cesium/?view=crustal_litho_thickness', iconUrl: '/img/crustal-thickness-360x270.png', infoUrl: 'https://www.earthbyte.org/webdav/ftp/earthbyte/gplates_portal/Afonso_etal_lithospheric_thickness_GJI2019/', category: 'dataset' },
  { name: 'Time Machine', url: 'https://deeptime.world/TimeMachine/', iconUrl: '/img/web-gplates-360x270.png', infoUrl: 'https://docs.deeptime.world/', category: 'tool' },
  { name: 'Reconstruction Tree', url: '/map/r12ntree', iconUrl: '/img/reconstruction-tree-360x270.png', infoUrl: '', category: 'tool' },
];

export const people: Person[] = [
  { name: 'Dietmar Müller', title: 'Professor of Geophysics', work: 'The University of Sydney', url: 'http://sydney.edu.au/science/people/dietmar.muller.php', photoUrl: '/img/dietmar-180x180.png' },
  { name: 'Xiaodong Qin', title: 'Research Software Engineer', work: 'The University of Sydney', url: 'https://www.linkedin.com/in/michael-chin-38745913', photoUrl: '/img/qin-180x180.png' },
  { name: 'Simon Williams', title: 'Associate Professor', work: 'University of Tasmania', url: 'https://www.researchgate.net/profile/Simon_Williams9', photoUrl: '/img/Simon_Williams-180x180.png' },
  { name: 'Adriana Dutkiewicz', title: 'Associate Professor', work: 'The University of Sydney', url: 'http://sydney.edu.au/science/people/adriana.dutkiewicz.php', photoUrl: '/img/Adriana-180x180.jpg' },
  { name: "Simon O'Callaghan", title: 'Senior Research Engineer', work: 'Data61', url: 'https://www.linkedin.com/in/simon-o-callaghan-07587633/', photoUrl: '/img/Simon-180x180.jpg' },
  { name: 'David Sandwell', title: 'Professor of Geophysics', work: 'Scripps Institution of Oceanography', url: 'http://topex.ucsd.edu/sandwell/', photoUrl: '/img/sandwell-180x180.jpg' },
  { name: 'Stefan Maus', title: 'Senior Scientist, Geomagnetism', work: '(CIRES) University of Colorado', url: 'http://geomag.org/info/smaus.html', photoUrl: '/img/stefan-180x180.jpg' },
  { name: 'Zheng-Xiang Li', title: 'Professor and ARC Laureate Fellow', work: 'Curtin University', url: 'https://research.curtin.edu.au/supervisor/prof-zheng-xiang-li/', photoUrl: '/img/Z-Li-180x180.png' },
  { name: 'Nicolas Flament', title: 'Associate Professor', work: 'University of Wollongong', url: 'https://scholars.uow.edu.au/display/nicolas_flament', photoUrl: '/img/Nicolas-180x180.jpg' },
  { name: 'Michael Gurnis', title: 'John E. and Hazel S. Smits Professor of Geophysics', work: 'California Institute of Technology', url: 'http://web.gps.caltech.edu/~gurnis/', photoUrl: '/img/Gurnis-180x180.jpg' },
  { name: 'Maria Seton', title: 'Associate Professor', work: 'The University of Sydney', url: 'http://sydney.edu.au/science/people/maria.seton.php', photoUrl: '/img/Maria-180x180.jpg' },
  { name: 'Joanne Whittaker', title: 'Associate Professor', work: 'IMAS, Univ. of Tasmania', url: 'http://www.utas.edu.au/profiles/staff/imas/joanne-whittaker', photoUrl: '/img/Jo-Whittaker-180x180.jpg' },
  { name: 'Sascha Brune', title: 'Senior Scientist and Head of the Geodynamic Modelling Section', work: 'GFZ German Research Centre for Geosciences', url: 'http://www.gfz-potsdam.de/en/section/geodynamic-modeling/staff/profil/sascha-brune/', photoUrl: '/img/Sascha_Brune_180x180.jpg' },
  { name: 'Nathaniel Butterworth', title: 'Senior Research Informatics Officer', work: 'Sydney Informatics Hub', url: 'https://www.linkedin.com/in/nathaniel-butterworth-72003877', photoUrl: '/img/nathan-180x180.jpg' },
  { name: 'Sarah MacLeod', title: '', work: '', url: 'http://www.earthbyte.org/tag/sarah-macleod/', photoUrl: '/img/SJM-180x180.jpg' },
  { name: 'Mandi Thran', title: 'Flood Forecaster', work: 'Bureau of Meteorology', url: 'https://research.unsw.edu.au/people/dr-mandi-thran', photoUrl: '/img/mandi-180x180.jpg' },
  { name: 'Christopher Scotese', title: 'Adjunct Professor', work: 'Emeritus, University of Texas', url: 'https://www.earth.northwestern.edu/our-people/affiliated-faculty/scotese-christopher.html', photoUrl: '/img/scotese-chris-180x180.jpg' },
  { name: 'Juan Carlos Afonso', title: 'A/Prof.', work: ' ITC, University of Twente', url: 'https://www.juanafonso.com/', photoUrl: '/img/Juan-Carlos-Afonso-180x180.png' },
];

export const sponsors: Sponsor[] = [
  {
    name: 'The University of Sydney',
    description:
      'is an Australian public research university in Sydney. Founded in 1850, it is Australia\'s first university and is regarded as one of its most prestigious. In 2015, it was ranked 45th in the QS World University Rankings. Additionally, Sydney graduates have been ranked the most employable in Australia and 14th most employable in the world, in the top 0.1%. Five Nobel and two Crafoord laureates have been affiliated with the university as graduates and faculty. Its campus is ranked in the top 10 of the world\'s most beautiful universities by the British Daily Telegraph and The Huffington Post, spreading across the inner-city suburbs of Camperdown and Darlington.',
    logoUrl: '/img/USyd-logo.png',
    url: 'http://sydney.edu.au/',
    featured: true,
  },
  {
    name: 'AuScope',
    description:
      'was designed to put Australia at the forefront of international geoscience and geospatial research and to create geoscience applications for the next generation. Its aim was to assist in building Australia\'s wealth through improved and sustainable discovery, development and management of our minerals, energy and groundwater assets. It provides a step-change in our ability to spatially map Australia\'s location and internal deformation, in particular enhancing our ability to contribute to natural hazard prediction and management, both here and for our immediate neighbours.',
    logoUrl: '/img/AuScope-logo.png',
    url: 'http://www.auscope.org.au/',
    featured: true,
  },
  {
    name: 'EarthByte',
    description:
      'is an internationally leading eGeoscience collaboration between several Australian Universities, international centres of excellence and industry partners. One of the fundamental aims of the EarthByte Group is geodata synthesis through space and time, assimilating the wealth of disparate geological and geophysical data into a four-dimensional Earth model including tectonics, geodynamics and surface processes. The EarthByte Group is pursuing open innovation via collaborative software development, high performance and distributed computing, "Big Data" analysis and by making open access digital data collections available to the community.',
    logoUrl: '/img/EarthByte-banner.png',
    url: 'http://www.earthbyte.org/'
  },
  {
    name: 'Caltech\'s Seismological Laboratory',
    description:
      ', an arm of the Division of Geological and Planetary Sciences (GPS), was established in 1921. It has a distinguished history of leadership in science and serving the public interest. Internationally recognized for excellence in geophysical research and academics and home to outstanding facilities in seismic networks, high performance computing, and mineral physics, the Seismo Lab is an ideal place for study and research. The Lab serves as a focal point for earthquake information in Southern California and the world.',
    logoUrl: '/img/seismo_lab_logo.png',
    url: 'http://www.seismolab.caltech.edu/'
  },
  {
    name: 'Curtin University',
    description:
      'is Western Australia\'s largest university, and is proud of its practical focus on finding creative solutions to problems through the innovative application of technology. Curtin is an innovative, global university known for its high-impact research, strong industry partnerships and commitment to preparing you for jobs of the future. And Curtin is ranked in the top one per cent of universities worldwide in the highly regarded Academic Ranking of World Universities (ARWU) 2020.',
    logoUrl: '/img/curtin-uni-logo.png',
    url: 'https://www.curtin.edu.au/'
  },
];
