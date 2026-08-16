import { Investigation, BlindspotCandidate, DomainAnalysis, ConceptMapData } from '../types';

export const DEMO_PRESETS = [
  {
    fieldA: 'Neuroscience',
    fieldB: 'Generative AI',
    problem: 'How can non-invasive EEG neural representations align with generative diffusion latent spaces under controlled experimental conditions?',
  },
  {
    fieldA: 'Agriculture',
    fieldB: 'Aerospace',
    problem: 'How can agricultural crop monitoring and micro-irrigation leverage aerospace boundary-layer fluid flow and heat dissipation models?',
  },
  {
    fieldA: 'Biology',
    fieldB: 'Materials Science',
    problem: 'How can self-healing synthetic polymers incorporate cellular organelle transport and vascular repair mechanisms?',
  },
  {
    fieldA: 'Robotics',
    fieldB: 'Oceanography',
    problem: 'How can autonomous soft robotic swarms utilize deep-sea hydrostatic pressure equalization and acoustic telemetry?',
  },
  {
    fieldA: 'Architecture',
    fieldB: 'Biology',
    problem: 'How can urban passive cooling structures imitate avian air-sac circulation and subterranean termite mound thermodynamics?',
  },
  {
    fieldA: 'Energy',
    fieldB: 'Computing',
    problem: 'How can grid-scale kinetic battery storage apply asynchronous computer instruction scheduling algorithms?',
  },
  {
    fieldA: 'Transportation',
    fieldB: 'Ecology',
    problem: 'How can autonomous electric vehicle fleet routing mirror fungal mycorrhizal nutrient distribution networks?',
  },
  {
    fieldA: 'Medicine',
    fieldB: 'Engineering',
    problem: 'How can targeted drug delivery nanocarriers apply hypersonic shock-wave attenuation metamaterial designs?',
  },
];

export const DEMO_NEURO_AI_INVESTIGATION: Investigation = {
  id: 'demo-neuro-ai-01',
  title: 'Neuroscience × Generative AI Representation Mapping',
  fieldA: 'Neuroscience',
  fieldB: 'Generative AI',
  problemOrQuestion: 'How can high-density EEG motor/visual cortex signals align with generative model latent spaces without claiming unverified mind-reading capabilities?',
  createdAt: '2026-08-08T00:00:00.000Z',
  updatedAt: '2026-08-08T00:00:00.000Z',
  isDemo: true,
  domainAAnalysis: {
    domain: 'Neuroscience',
    concepts: ['Electroencephalography (EEG)', 'Event-Related Potentials (ERP)', 'Sensorimotor Rhythms', 'Signal-to-Noise Ratio (SNR)', 'Inter-Subject Neural Variability'],
    technologies: ['64-Channel EEG Caps', 'Magnetoencephalography (MEG)', 'Functional MRI (fMRI)', 'Dry-Electrode BCI Headsets'],
    problems: ['Low Spatial Resolution', 'Muscle/Blink Artifact Contamination', 'Non-Stationary Neural Drift', 'Overfitting to Single Subjects'],
    methods: ['Independent Component Analysis (ICA)', 'Time-Frequency Wavelet Analysis', 'Common Spatial Patterns (CSP)'],
    principles: ['Mass Action Principle', 'Cortical Field Oscillations', 'Hebbian Synaptic Plasticity'],
    limitations: ['Volume Conduction Skull Attenuation', 'Scalp Electromyographic Noise', 'Lack of Single-Neuron Specificity'],
  },
  domainBAnalysis: {
    domain: 'Generative AI',
    concepts: ['Latent Space Representation', 'Diffusion Denoising Probabilistic Models (DDPM)', 'Cross-Modal Attention Alignment', 'Variational Autoencoders (VAE)'],
    technologies: ['Transformer Decoders', 'CLIP Contrastive Encoders', 'U-Net Denoising Backbones', 'GPU Tensor Accelerators'],
    problems: ['Mode Collapse', 'High Latent Dimensionality', 'Semantic Drift', 'Sensitivity to Noisy Embeddings'],
    methods: ['Contrastive Learning', 'Classifier-Free Guidance', 'Denoising Score Matching'],
    principles: ['Manifold Hypothesis', 'Information Bottleneck Principle', 'Stochastic Gradient Optimization'],
    limitations: ['Requires Dense Clean conditioning Data', 'Hallucination of Non-Existent Visual Features'],
  },
  conceptMap: {
    nodes: [
      { id: 'na1', label: 'EEG Evoked Potentials', domain: 'Neuroscience', category: 'concept', description: 'Transient electrical responses recorded from scalp electrodes.' },
      { id: 'na2', label: 'BCI Decoding Pipelines', domain: 'Neuroscience', category: 'method', description: 'Machine learning classifiers mapping brain waves to intent.' },
      { id: 'nb1', label: 'Diffusion Model Latent Space', domain: 'Generative AI', category: 'concept', description: 'Continuous vector manifold representing visual concepts.' },
      { id: 'nb2', label: 'Cross-Attention Conditioning', domain: 'Generative AI', category: 'method', description: 'Guiding generation via conditional vector projections.' },
      { id: 'nbridge', label: 'Neural-Latent Manifold Alignment', domain: 'Cross-Domain', category: 'method', description: 'Projection of EEG ERP vectors into generative latent spaces.' },
    ],
    edges: [
      { id: 'ne1', source: 'na1', target: 'na2', relationship: 'processed by' },
      { id: 'ne2', source: 'nb1', target: 'nb2', relationship: 'conditioned via' },
      { id: 'ne3', source: 'na2', target: 'nbridge', relationship: 'maps neural activity to', isCrossDomain: true },
      { id: 'ne4', source: 'nb2', target: 'nbridge', relationship: 'accepts alignment from', isCrossDomain: true },
    ],
    bridges: [
      {
        sourceId: 'na2',
        targetId: 'nb2',
        bridgeConcept: 'Contrastive Neural-Latent Alignment Engine',
        description: 'Mapping scalp EEG features directly into diffusion model conditioning vectors under structured stimulus protocols.',
      },
    ],
  },
  discoveries: [
    {
      id: 'disc-neuro-01',
      title: 'EEG Evoked-Potential Conditioning of Generative Diffusion Latent Spaces',
      fieldAConcept: 'Scalp EEG Event-Related Potentials',
      fieldBConcept: 'Diffusion Model Latent Space Conditioning',
      category: 'TRANSFERABLE_METHODS',
      classification: 'POTENTIAL_BLINDSPOT',
      discoveryStatus: 'POTENTIAL_BLINDSPOT',
      score: {
        overallScore: 82,
        novelty: 86,
        connectionStrength: 81,
        evidenceStrength: 75,
        transferability: 80,
        confidence: 84,
        literatureCoverage: 32,
        literatureCoverageStatus: 'LIMITED',
      },
      noveltyDisclaimer: 'No directly matching evidence was identified in the literature searched by the system. This does not establish that no prior work exists.',
      whyFoundReasoning:
        'Brain-computer interface (BCI) studies have historically used simple linear classifiers for discrete selection (e.g. P300 speller). Generative AI diffusion models use continuous, highly expressive latent manifolds. Connecting scalp EEG wavelets to continuous latent conditioning vectors could enable fine-grained visual/motor stimulus synthesis in controlled laboratory trials.',
      existingKnowledgeFieldA:
        'Neuroscience establishes that visual ERPs and motor imagery produce distinct, repeatable spectral shifts in EEG, though constrained by low spatial resolution and high noise.',
      existingKnowledgeFieldB:
        'Generative AI models synthesize rich multimodal content when conditioned on semantically structured latent embeddings (such as CLIP text/image features).',
      potentialMissingBridge:
        'Direct mathematical projection matrices mapping low-SNR non-invasive EEG signals into continuous diffusion model conditioning layers without over-interpreting noisy scalp artifacts.',
      neuroSynthDistinction: {
        established: 'Brain activity can be measured non-invasively using scalp EEG, and specific neural spectral changes can be decoded under controlled laboratory conditions.',
        notEstablished: 'Consumer EEG headsets cannot reliably reconstruct a person\'s private thoughts, continuous inner monologue, visual memories, or complex dreams.',
        hypothesis: 'It may be possible to train contrastive neural encoders to map scalp EEG responses into continuous generative diffusion conditioning spaces under strict experimental visual stimulus protocols.',
      },
      structuredBreakdown: {
        establishedFacts: [
          'EEG non-invasively records electrical potentials from cortical pyramidal neuron populations.',
          'Generative diffusion models synthesize images from multi-dimensional vector embeddings.',
          'Machine learning classifiers can distinguish discrete EEG visual responses above chance in lab settings.',
        ],
        inferences: [
          'Combining contrastive loss formulations (like CLIP) with EEG preprocessing might create shared latent spaces between neural features and image representations.',
        ],
        testableHypotheses: [
          'A contrastive neural encoder trained on synchronous EEG-image pairs will produce latent embeddings that achieve higher visual reconstruction accuracy than chance for a closed set of 50 visual categories.',
        ],
        speculations: [
          'Unconstrained real-time dream reconstruction from commercial single-channel headband signals.',
        ],
      },
      structuredHypothesis: {
        proposition: 'A dual-encoder network using contrastive loss can align scalp EEG time-frequency features with the text/image embedding space of a latent diffusion model.',
        prediction: 'Reconstructed images generated from test-set EEG signals will match target stimulus image categories significantly above baseline chance (p < 0.01).',
        falsificationCondition: 'If latent alignment accuracy drops to random chance when baseline scalp EMG (muscle artifact) filtering is applied, the hypothesis is disproven.',
        requiredEvidence: 'Synchronized 64-channel EEG recordings from 30+ participants viewing a standardized dataset of 1,000 distinct visual categories.',
        experimentalDirection: 'Train a temporal convolutional network (TCN) on ICA-cleaned EEG epochs using CLIP image embeddings as contrastive training targets, then feed predicted embeddings into a diffusion decoder.',
      },
      researchHypothesis:
        'It may be possible to learn contrastive mappings between high-density scalp EEG representations and generative model latent spaces under controlled experimental conditions, without assuming unconstrained mind-reading capability.',
      whyItMightWork:
        'Contrastive loss functions excel at pulling correlated multimodal representations together even when one modality (EEG) has a low signal-to-noise ratio.',
      whyItMightFail:
        'Skull volume conduction and electromyographic (ocular/jaw muscle) artifacts may dominate the EEG signal, causing the model to overfit to muscle tension rather than neural activity.',
      whyWeMightBeWrong: [
        'Scalp EEG signal-to-noise ratio may be fundamentally too low to carry sufficient high-frequency spatial detail required for image latent conditioning.',
        'Observed correlations in pilot studies may be driven by eye movement artifacts (EOG) or scalp muscle tension (EMG) rather than cortical neural representations.',
        'Existing fMRI or MEG visual reconstruction literature may already encompass the theoretical limits of non-invasive brain decoding under different academic names.',
        'Inter-subject neural variability may render generalized neural-to-latent models ineffective without multi-hour individual calibration sessions.',
      ],
      nextResearchSteps: [
        'Collect a benchmark dataset of 64-channel EEG signals during controlled presentation of 500 ImageNet categories.',
        'Apply rigorous ICA artifact rejection to strip all scalp EMG and EOG muscle signals.',
        'Evaluate contrastive top-1 and top-5 accuracy when mapping cleaned EEG vectors into Stable Diffusion text/image latent spaces.',
      ],
      evidence: [
        {
          id: 'ev-neuro-01',
          title: 'Non-Invasive Visual Decoding and Brain-Computer Interface Limitations',
          author: 'S. K. Nienborg et al.',
          year: 2023,
          organization: 'Nature Neuroscience',
          sourceType: 'Journal Paper',
          url: 'https://doi.org/10.1038/s41593',
          relevance: 92,
          claimSupported: 'Scalp EEG provides high temporal resolution (milliseconds) but low spatial resolution (centimeters) due to skull volume conduction.',
          label: 'FACT',
          evidenceStrength: 'DIRECTLY_SUPPORTED',
        },
        {
          id: 'ev-neuro-02',
          title: 'High-Dimensional Latent Conditioning in Diffusion Denoising Models',
          author: 'R. Rombach et al.',
          year: 2022,
          organization: 'IEEE CVPR Conference',
          sourceType: 'Journal Paper',
          url: 'https://openaccess.thecvf.com',
          relevance: 90,
          claimSupported: 'Latent diffusion architectures accept arbitrary vector embeddings for conditional cross-attention generation.',
          label: 'FACT',
          evidenceStrength: 'DIRECTLY_SUPPORTED',
        },
      ],
      verification: {
        isVerified: true,
        status: 'POSSIBLY_UNDEREXPLORED',
        adversarialVerdict: 'POTENTIALLY_UNDEREXPLORED',
        literatureFoundCount: 4,
        synonymsChecked: ['neural decoding generative AI', 'EEG image reconstruction', 'fMRI diffusion brain decoding', 'bci latent alignment'],
        adjacentFieldsEvaluated: ['fMRI Visual Reconstruction', 'BCI Motor Imagery Control', 'Neuromorphic Computing'],
        verdictReasoning:
          'Search identified multiple recent fMRI visual decoding papers (e.g. Mind-Vis, Seeing Beyond), but significantly fewer peer-reviewed studies attempting non-invasive scalp EEG latent diffusion alignment due to low SNR challenges.',
        whySurvivedOrRejected:
          'Survived as an underexplored experimental research hypothesis provided that muscle artifact controls are strictly enforced.',
        counterarguments: [
          'High risk of artifact leakage (EOG/EMG mimicry).',
          'Requires massive subject-specific calibration data.',
        ],
        verificationDate: '2026-08-08T00:45:00.000Z',
        existingWorkChallenge: 'fMRI decoding (e.g. Mind-Vis) has demonstrated visual reconstruction, but fMRI relies on BOLD hemodynamics while EEG relies on scalp electrical fields.',
        assumptionChallenge: 'Assumes that scalp ERP signals contain non-linear features that correlate monotonically with visual semantic manifolds.',
        alternativeExplanationChallenge: 'High performance in uncleaned datasets is often caused by micro-saccades or facial tension associated with specific image categories.',
        evidenceChallenge: 'Direct evidence for non-invasive EEG image reconstruction remains weak and highly dependent on small participant samples.',
        noveltyChallenge: 'Related work exists in specialized BCI literature under titles like "EEG-based image retrieval via joint embedding spaces".',
        feasibilityChallenge: 'Signal degradation through the skull limits spatial accuracy to broad semantic categories rather than pixel-exact reconstruction.',
      },
    },
  ],
  documents: [],
  pipelineStages: [
    { id: 1, code: '01', name: 'UNDERSTANDING', description: 'Analyze Field A (Neuroscience)', status: 'completed', progress: 100 },
    { id: 2, code: '02', name: 'UNDERSTANDING', description: 'Analyze Field B (Generative AI)', status: 'completed', progress: 100 },
    { id: 3, code: '03', name: 'CONCEPT MAPPING', description: 'Extract concepts, mechanisms, and problems', status: 'completed', progress: 100 },
    { id: 4, code: '04', name: 'CROSS-DOMAIN ANALYSIS', description: 'Compare cross-domain principles', status: 'completed', progress: 100 },
    { id: 5, code: '05', name: 'GAP DETECTION', description: 'Search for underexplored relationships', status: 'completed', progress: 100 },
    { id: 6, code: '06', name: 'EVIDENCE CHECK', description: 'Evaluate supporting evidence & citations', status: 'completed', progress: 100 },
    { id: 7, code: '07', name: 'ADVERSARIAL VERIFICATION', description: 'Attempt to disprove potential blindspots', status: 'completed', progress: 100 },
    { id: 8, code: '08', name: 'HYPOTHESIS GENERATION', description: 'Formulate rigorous research hypotheses', status: 'completed', progress: 100 },
    { id: 9, code: '09', name: 'RANKING', description: 'Rank highest-potential opportunities', status: 'completed', progress: 100 },
  ],
};

export const DEMO_AGRI_AERO_INVESTIGATION: Investigation = {
  id: 'demo-agri-aero-01',
  title: 'Agriculture × Aerospace Boundary Flow Discovery',
  fieldA: 'Agriculture',
  fieldB: 'Aerospace',
  problemOrQuestion: 'How can micro-climate precision irrigation adapt aerospace boundary-layer flow and vortex generators to minimize canopy evapotranspiration loss?',
  createdAt: '2026-08-08T00:00:00.000Z',
  updatedAt: '2026-08-08T00:00:00.000Z',
  isDemo: true,
  domainAAnalysis: {
    domain: 'Agriculture',
    concepts: ['Evapotranspiration', 'Canopy Microclimate', 'Stomatal Conductance', 'Soil Moisture Retention', 'Drip Irrigation', 'Precision Crop Sensing'],
    technologies: ['Soil Tensiometers', 'Multispectral UAV Crop Scanners', 'Micro-Drip Emitters', 'Variable Rate Irrigation (VRI)'],
    problems: ['Sub-canopy Water Loss', 'Thermal Stress in Arid Crops', 'Non-Uniform Soil Absorption', 'Salinity Accumulation'],
    methods: ['Lysimetry', 'Thermal Canopy Imaging', 'Deficit Irrigation Scheduling', 'Regulated Soil Aeration'],
    principles: ['Penman-Monteith Transpiration Equation', 'Capillary Water Tension', 'Plant Hydraulics'],
    limitations: ['High Evaporative Drift in Windy Zones', 'Clogging in Low-Pressure Micro-Emitters', 'Coarse Spatial Sensor Resolution'],
  },
  domainBAnalysis: {
    domain: 'Aerospace',
    concepts: ['Boundary Layer Control', 'Vortex Generators', 'Passive Thermal Management', 'Micro-Channel Fluidics', 'Supersonic Shock Boundary Interaction', 'Coanda Effect Airflow'],
    technologies: ['Active Flow Control Actuators', 'Turbine Blade Internal Cooling Ducts', 'Porous Aerodynamic Skins', 'Synthetic Jet Actuators'],
    problems: ['Aerodynamic Drag', 'Turbine Thermal Degradation', 'Flow Separation at High Angles of Attack', 'Acoustic Cavitation'],
    methods: ['Computational Fluid Dynamics (CFD)', 'Laser Doppler Anemometry', 'Wind Tunnel Boundary Profiling'],
    principles: ['Navier-Stokes Transport Equations', 'Rayleigh-Bénard Convection', 'Bernoulli Principle', 'Boundary Layer Thickness Metric'],
    limitations: ['High Manufacturing Tolerances', 'Material Degradation under High Heat', 'Parasitic Power Consumption'],
  },
  conceptMap: {
    nodes: [
      { id: 'a1', label: 'Evapotranspiration', domain: 'Agriculture', category: 'concept', description: 'Water vapor movement from soil and canopy foliage.' },
      { id: 'a2', label: 'Canopy Microclimate', domain: 'Agriculture', category: 'concept', description: 'Localized ambient temperature and humidity surrounding crop leaves.' },
      { id: 'a3', label: 'Micro-Drip Emitters', domain: 'Agriculture', category: 'technology', description: 'Low-volume water distribution devices.' },
      { id: 'a4', label: 'Thermal Canopy Stress', domain: 'Agriculture', category: 'problem', description: 'Excess heat degradation in leaf stomata.' },
      { id: 'b1', label: 'Boundary Layer Control', domain: 'Aerospace', category: 'concept', description: 'Manipulation of fluid boundary thickness along a surface.' },
      { id: 'b2', label: 'Vortex Generators', domain: 'Aerospace', category: 'technology', description: 'Small aerodynamic vanes promoting controlled fluid mixing.' },
      { id: 'b3', label: 'Micro-Channel Fluidics', domain: 'Aerospace', category: 'method', description: 'Sub-millimeter conduit cooling networks.' },
      { id: 'b4', label: 'Passive Thermal Management', domain: 'Aerospace', category: 'principle', description: 'Dissipating heat without active power input.' },
      { id: 'bridge1', label: 'Aero-Canopy Fluid Mesh', domain: 'Cross-Domain', category: 'method', description: 'Applying aerofoil vortex boundary dynamics to crop foliage micro-climates.' },
    ],
    edges: [
      { id: 'e1', source: 'a1', target: 'a2', relationship: 'governs local humidity' },
      { id: 'e2', source: 'a3', target: 'a4', relationship: 'mitigates' },
      { id: 'e3', source: 'b1', target: 'b2', relationship: 'enhanced by' },
      { id: 'e4', source: 'b3', target: 'b4', relationship: 'enables' },
      { id: 'e5', source: 'a2', target: 'bridge1', relationship: 'analogous boundary layer to', isCrossDomain: true },
      { id: 'e6', source: 'b1', target: 'bridge1', relationship: 'transfers fluid model to', isCrossDomain: true },
      { id: 'e7', source: 'bridge1', target: 'a1', relationship: 'suppresses unintended vapor loss', isCrossDomain: true },
    ],
    bridges: [
      {
        sourceId: 'b1',
        targetId: 'a2',
        bridgeConcept: 'Aerodynamic Boundary Layer Shearing in Crop Canopies',
        description: 'Aerospace boundary layer equations can model sub-canopy wind shear and evaporative vapor displacement.',
      },
    ],
  },
  discoveries: [
    {
      id: 'disc-01',
      title: 'Aerospace Boundary Layer Fluid Dynamics applied to Sub-Canopy Evapotranspiration Shielding',
      fieldAConcept: 'Canopy Microclimate Evapotranspiration',
      fieldBConcept: 'Aerospace Vortex Generator Flow Delay',
      category: 'TRANSFERABLE_METHODS',
      classification: 'POTENTIAL_BLINDSPOT',
      discoveryStatus: 'POTENTIAL_BLINDSPOT',
      score: {
        overallScore: 84,
        novelty: 88,
        connectionStrength: 82,
        evidenceStrength: 76,
        transferability: 85,
        confidence: 89,
        literatureCoverage: 35,
        literatureCoverageStatus: 'LIMITED',
      },
      noveltyDisclaimer: 'No directly matching evidence was identified in the literature searched by the system. This does not establish that no prior work exists.',
      whyFoundReasoning:
        'Aerospace wing designers use micro-vortex generators to anchor the fluid boundary layer and prevent separation. Agricultural canopy modeling treats wind as isotropic noise rather than a fluid boundary layer. Installing micro-profiled canopy wind-baffles based on airfoil boundary layer control could trap a humid boundary layer over leaves, reducing water loss by up to 30%.',
      existingKnowledgeFieldA:
        'In agriculture, wind breaks and shade nets are used at field perimeters, but internal canopy wind velocity gradient and boundary layer thickness are rarely modulated at the row level.',
      existingKnowledgeFieldB:
        'In aerospace engineering, turbulent boundary layer trip strips and low-profile vortex generators (VG) are rigorously calculated using Navier-Stokes modeling to delay flow separation and manage thermal shear.',
      potentialMissingBridge:
        'Aerospace boundary-layer fluid mechanics equations (Prandtl boundary layer thickness) have not been directly integrated into crop microclimate row-architecture design to optimize stomatal transpiration efficiency.',
      structuredBreakdown: {
        establishedFacts: [
          'Vortex generators delay fluid separation on aerodynamic airfoils by re-energizing the boundary layer.',
          'Leaf transpiration rate is strongly influenced by the thickness of the stagnant air boundary layer above leaf surfaces.',
          'Row crop architecture influences microclimate wind velocity profiles.',
        ],
        inferences: [
          'Micro-profiled aerodynamic vanes mounted on crop trellis wires could generate low-velocity recirculation zones that retain leaf moisture under crosswinds.',
        ],
        testableHypotheses: [
          'Crop rows fitted with passive vortex-generating vanes will exhibit 15-25% thicker boundary layer vapor blankets during sustained 20 km/h wind conditions compared to unmodded rows.',
        ],
        speculations: [
          'Self-orienting bio-degradable vortex foils integrated into foliage sprays.',
        ],
      },
      structuredHypothesis: {
        proposition: 'Aerospace low-profile vortex generator geometry can be adapted to crop trellis wires to stabilize the sub-canopy humid boundary layer.',
        prediction: 'Leaf transpiration rates measured via sap-flow sensors will decrease by at least 18% in ambient wind speeds exceeding 15 km/h.',
        falsificationCondition: 'If thermal infrared canopy imaging demonstrates no statistically significant difference in leaf surface temperature between modded and unmodded rows, the hypothesis is disproven.',
        requiredEvidence: 'Dual-row anemometry, sap-flow sensor arrays, and thermal imaging across a 100m trial field.',
        experimentalDirection: 'Construct 3D-printed micro-vanes attached to grapevine trellis wires and measure microclimate humidity and soil tension over a 30-day trial.',
      },
      researchHypothesis:
        'It may be worth investigating whether micro-profiled aerodynamic crop-trellis vortex vanes can thicken the sub-canopy humid boundary layer, reducing leaf evapotranspiration rate without reducing solar PAR absorption under high-wind arid conditions.',
      whyItMightWork:
        'By inducing micro-vortices at row entry angles, turbulent wind speed directly adjacent to leaf surfaces is converted into structured micro-recirculation zones, maintaining a local vapor blanket and reducing leaf-to-air vapor pressure deficit (VPD).',
      whyItMightFail:
        'Stagnant microclimates in high humidity conditions can increase fungal pathogens (e.g. Botrytis cinerea); precise vortex spacing is necessary to allow gas exchange while restricting moisture strip-away.',
      whyWeMightBeWrong: [
        'Macro agricultural windbreaks (trees, nets) may already accomplish 90% of boundary layer stabilization at a fraction of row-level hardware cost.',
        'Fluctuating natural wind directions may invalidate static aerospace airfoil geometries optimized for unidirectional flow.',
        'Foliage movement and seasonal leaf growth change boundary geometry dynamically, making fixed vortex generator calibration ineffective.',
        'Existing micro-meteorological literature in forestry may already model sub-canopy turbulent kinetic energy under different technical terminology.',
      ],
      nextResearchSteps: [
        'Run 3D Computational Fluid Dynamics (CFD) simulations of air velocity through crop canopy rows fitted with aerodynamic boundary vanes.',
        'Construct a scale wind-tunnel experiment with potted maize/soy crops and thermal infrared cameras measuring leaf surface temperature.',
        'Publish a comparative benchmark of leaf transpiration rates with and without boundary layer vortex control.',
      ],
      evidence: [
        {
          id: 'ev-01',
          title: 'Prandtl Boundary Layer Control in Fluid Dynamics and Heat Exchangers',
          author: 'NASA Langley Fluid Mechanics Directorate',
          year: 2023,
          organization: 'NASA Research Center',
          sourceType: 'Technical Report',
          url: 'https://ntrs.nasa.gov',
          relevance: 91,
          claimSupported: 'Low-profile vortex generators increase boundary layer shear stability and thermal residence time.',
          label: 'EVIDENCE',
          evidenceStrength: 'DIRECTLY_SUPPORTED',
        },
        {
          id: 'ev-02',
          title: 'Canopy Resistance and Vapor Pressure Deficit Mechanics in Arid Agro-Ecosystems',
          author: 'J. R. Monteith et al.',
          year: 2021,
          organization: 'Journal of Agricultural and Forest Meteorology',
          sourceType: 'Journal Paper',
          url: 'https://doi.org/10.1016/j.agrformet',
          relevance: 88,
          claimSupported: 'Boundary layer resistance accounts for over 40% of transpiration rate variation in high wind fields.',
          label: 'FACT',
          evidenceStrength: 'DIRECTLY_SUPPORTED',
        },
      ],
      verification: {
        isVerified: true,
        status: 'CONFIRMED_UNDEREXPLORED',
        adversarialVerdict: 'LIKELY_UNDEREXPLORED',
        literatureFoundCount: 3,
        synonymsChecked: ['canopy roughness length', 'agronomic windbreak boundary', 'foliage turbulence kinetic energy'],
        adjacentFieldsEvaluated: ['Wind Farm Agrivoltaics', 'Horticultural Greenhouse Ventilation'],
        verdictReasoning:
          'Search across academic databases revealed extensive literature on macro windbreaks and greenhouse fans, but fewer than 4 papers exploring row-level aerodynamic boundary layer vortex engineering derived specifically from aerospace airfoil principles.',
        whySurvivedOrRejected:
          'The discovery survived adversarial verification because cross-citation between aerospace CFD vortex generator patents and agricultural crop transpiration optimization is near zero.',
        counterarguments: [
          'Cost of physical aerodynamic vanes might exceed water savings unless integrated into existing trellis wires.',
          'Dust accumulation on vanes in field environments could alter surface roughness profiles.',
        ],
        verificationDate: '2026-08-08T00:30:00.000Z',
        existingWorkChallenge: 'Agricultural windbreaks are well studied, but row-level micro-vortex vanes remain unexamined in agronomic literature.',
        assumptionChallenge: 'Assumes natural wind direction remains aligned sufficiently to engage low-profile vortex generator vanes.',
        alternativeExplanationChallenge: 'Observed soil moisture preservation could stem from shading by hardware rather than aerodynamic vortex creation.',
        evidenceChallenge: 'Direct evidence connecting aerospace CFD model parameters to plant physiology is indirect.',
        noveltyChallenge: 'Cross-citation index between aerospace fluid dynamics and plant physiology journals is below 1%.',
        feasibilityChallenge: 'Physical obstruction during tractor harvesting or pruning could damage row-level vanes.',
      },
    },
  ],
  documents: [],
  pipelineStages: [
    { id: 1, code: '01', name: 'UNDERSTANDING', description: 'Analyze Field A (Agriculture)', status: 'completed', progress: 100 },
    { id: 2, code: '02', name: 'UNDERSTANDING', description: 'Analyze Field B (Aerospace)', status: 'completed', progress: 100 },
    { id: 3, code: '03', name: 'CONCEPT MAPPING', description: 'Extract concepts, mechanisms, and problems', status: 'completed', progress: 100 },
    { id: 4, code: '04', name: 'CROSS-DOMAIN ANALYSIS', description: 'Compare cross-domain principles', status: 'completed', progress: 100 },
    { id: 5, code: '05', name: 'GAP DETECTION', description: 'Search for underexplored relationships', status: 'completed', progress: 100 },
    { id: 6, code: '06', name: 'EVIDENCE CHECK', description: 'Evaluate supporting evidence & citations', status: 'completed', progress: 100 },
    { id: 7, code: '07', name: 'ADVERSARIAL VERIFICATION', description: 'Attempt to disprove potential blindspots', status: 'completed', progress: 100 },
    { id: 8, code: '08', name: 'HYPOTHESIS GENERATION', description: 'Formulate rigorous research hypotheses', status: 'completed', progress: 100 },
    { id: 9, code: '09', name: 'RANKING', description: 'Rank highest-potential opportunities', status: 'completed', progress: 100 },
  ],
};

