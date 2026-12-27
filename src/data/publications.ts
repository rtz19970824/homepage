export type PubType = 'journal' | 'conference' | 'preprint';

export type PubTopic =
  | 'RL & Control'
  | 'Optimization'
  | 'Inference & Transport'
  | 'Causality & Games'
  | 'Deep Learning & Robustness';

export interface Publication {
  id: string;
  title: string;
  authors: string[];
  year: number;
  type: PubType;
  venueShort: string;
  venueFull: string;
  topics: PubTopic[];
  selected?: boolean;
  venueUrl?: string;
  venueLabel?: string;
  arxivId?: string;
  codeUrl?: string;
  note?: string;
  bibExtra?: Record<string, string>;
}

export const PUB_TOPICS: PubTopic[] = [
  'RL & Control',
  'Optimization',
  'Inference & Transport',
  'Causality & Games',
  'Deep Learning & Robustness',
];

export const PUBLICATIONS: Publication[] = [
  {
    id: 'ren2025sdec-tac',
    title: 'Stochastic Nonlinear Control via Finite-Dimensional Spectral Dynamics Embedding',
    authors: ['Zhaolin Ren', 'Tongzheng Ren', 'Haitong Ma', 'Na Li', 'Bo Dai'],
    year: 2025,
    type: 'journal',
    venueShort: 'IEEE TAC 2025',
    venueFull: 'IEEE Transactions on Automatic Control',
    topics: ['RL & Control'],
    selected: true,
    venueUrl: 'https://doi.org/10.1109/tac.2025.3580296',
    venueLabel: 'IEEE TAC',
    arxivId: '2304.03907',
    codeUrl: 'https://github.com/CoNG-harvard/repr_control',
    note: 'Vol. 70, No. 12, pp. 7907–7922',
    bibExtra: { volume: '70', number: '12', pages: '7907--7922', doi: '10.1109/TAC.2025.3580296' },
  },
  {
    id: 'sun2025spectral-causal',
    title: 'Spectral Representation for Causal Estimation with Hidden Confounders',
    authors: ['Haotian Sun*', 'Antoine Moulin*', 'Tongzheng Ren*', 'Arthur Gretton', 'Bo Dai'],
    year: 2025,
    type: 'conference',
    venueShort: 'AISTATS 2025',
    venueFull: 'Proceedings of the 28th International Conference on Artificial Intelligence and Statistics (AISTATS)',
    topics: ['Causality & Games', 'RL & Control'],
    selected: true,
    venueUrl: 'https://proceedings.mlr.press/v258/sun25d.html',
    venueLabel: 'PMLR',
    arxivId: '2407.10448',
  },
  {
    id: 'zhang2024provable-porl',
    title: 'Provable Representation with Efficient Planning for Partially Observable Reinforcement Learning',
    authors: ['Hongming Zhang*', 'Tongzheng Ren*', 'Chenjun Xiao', 'Dale Schuurmans', 'Bo Dai'],
    year: 2024,
    type: 'conference',
    venueShort: 'ICML 2024',
    venueFull: 'Proceedings of the 41st International Conference on Machine Learning (ICML)',
    topics: ['RL & Control'],
    selected: true,
    venueUrl: 'https://proceedings.mlr.press/v235/zhang24bd.html',
    venueLabel: 'PMLR',
    arxivId: '2311.12244',
  },
  {
    id: 'akbarian2024curvature',
    title: 'Improving Computational Complexity in Statistical Models with Local Curvature Information',
    authors: ['Pedram Akbarian*', 'Tongzheng Ren*', 'Jiacheng Zhuo', 'Sujay Sanghavi', 'Nhat Ho'],
    year: 2024,
    type: 'conference',
    venueShort: 'ICML 2024',
    venueFull: 'Proceedings of the 41st International Conference on Machine Learning (ICML)',
    topics: ['Optimization'],
    selected: true,
    venueUrl: 'https://proceedings.mlr.press/v235/akbarian24a.html',
    venueLabel: 'PMLR',
  },
  {
    id: 'jin2024bfgs',
    title: 'Statistical and Computational Complexities of BFGS Quasi-Newton Method for Generalized Linear Models',
    authors: ['Qiujiang Jin', 'Tongzheng Ren', 'Nhat Ho', 'Aryan Mokhtari'],
    year: 2024,
    type: 'journal',
    venueShort: 'TMLR 2024',
    venueFull: 'Transactions on Machine Learning Research',
    topics: ['Optimization'],
    venueUrl: 'https://openreview.net/forum?id=PIL3YWXmx2',
    venueLabel: 'OpenReview',
    arxivId: '2206.00207',
  },
  {
    id: 'nguyen2023markovian',
    title: 'Markovian Sliced Wasserstein Distances: Beyond Independent Projections',
    authors: ['Khai Nguyen', 'Tongzheng Ren', 'Nhat Ho'],
    year: 2023,
    type: 'conference',
    venueShort: 'NeurIPS 2023',
    venueFull: 'Advances in Neural Information Processing Systems (NeurIPS)',
    topics: ['Inference & Transport'],
    venueUrl: 'https://proceedings.neurips.cc/paper_files/paper/2023/hash/7d2b770c3ccd35b41c9453ef6f8765a3-Abstract-Conference.html',
    venueLabel: 'NeurIPS',
    arxivId: '2301.03749',
  },
  {
    id: 'han2023robust-transformers',
    title: 'Designing Robust Transformers using Robust Kernel Density Estimation',
    authors: ['Xing Han', 'Tongzheng Ren', 'Tan Minh Nguyen', 'Khai Nguyen', 'Joydeep Ghosh', 'Nhat Ho'],
    year: 2023,
    type: 'conference',
    venueShort: 'NeurIPS 2023',
    venueFull: 'Advances in Neural Information Processing Systems (NeurIPS)',
    topics: ['Deep Learning & Robustness'],
    venueUrl: 'https://proceedings.neurips.cc/paper_files/paper/2023/hash/a766f56d2da42cae20b5652970ec04ef-Abstract-Conference.html',
    venueLabel: 'NeurIPS',
    arxivId: '2210.05794',
  },
  {
    id: 'ren2023sdec-cdc',
    title: 'Stochastic Nonlinear Control via Finite-Dimensional Spectral Dynamic Embedding',
    authors: ['Tongzheng Ren', 'Zhaolin Ren', 'Na Li', 'Bo Dai'],
    year: 2023,
    type: 'conference',
    venueShort: 'CDC 2023',
    venueFull: 'Proceedings of the 62nd IEEE Conference on Decision and Control (CDC)',
    topics: ['RL & Control'],
    venueUrl: 'https://doi.org/10.1109/cdc49753.2023.10383842',
    venueLabel: 'IEEE CDC',
    arxivId: '2304.03907',
    codeUrl: 'https://github.com/CoNG-harvard/repr_control',
  },
  {
    id: 'zhang2023ebpr',
    title: 'Energy-based Predictive Representations for Partially Observed Reinforcement Learning',
    authors: ['Tianjun Zhang*', 'Tongzheng Ren*', 'Chenjun Xiao', 'Wenli Xiao', 'Joseph E. Gonzalez', 'Dale Schuurmans', 'Bo Dai'],
    year: 2023,
    type: 'conference',
    venueShort: 'UAI 2023',
    venueFull: 'Proceedings of the 39th Conference on Uncertainty in Artificial Intelligence (UAI)',
    topics: ['RL & Control'],
    venueUrl: 'https://proceedings.mlr.press/v216/zhang23b.html',
    venueLabel: 'PMLR',
  },
  {
    id: 'ren2023lvrep',
    title: 'Latent Variable Representation for Reinforcement Learning',
    authors: ['Tongzheng Ren*', 'Chenjun Xiao*', 'Tianjun Zhang', 'Na Li', 'Zhaoran Wang', 'Sujay Sanghavi', 'Dale Schuurmans', 'Bo Dai'],
    year: 2023,
    type: 'conference',
    venueShort: 'ICLR 2023',
    venueFull: 'International Conference on Learning Representations (ICLR)',
    topics: ['RL & Control'],
    selected: true,
    venueUrl: 'https://openreview.net/forum?id=mQpmZVzXK1h',
    venueLabel: 'OpenReview',
    arxivId: '2212.08765',
  },
  {
    id: 'nguyen2023hsw',
    title: 'Hierarchical Sliced Wasserstein Distance',
    authors: ['Khai Nguyen', 'Tongzheng Ren', 'Huy Nguyen', 'Litu Rout', 'Tan Nguyen', 'Nhat Ho'],
    year: 2023,
    type: 'conference',
    venueShort: 'ICLR 2023',
    venueFull: 'International Conference on Learning Representations (ICLR)',
    topics: ['Inference & Transport'],
    venueUrl: 'https://openreview.net/forum?id=CUOaVn6mYEj',
    venueLabel: 'OpenReview',
    arxivId: '2209.13570',
  },
  {
    id: 'ren2023spectral',
    title: 'Spectral Decomposition Representation for Reinforcement Learning',
    authors: ['Tongzheng Ren*', 'Tianjun Zhang*', 'Lisa Lee', 'Joseph E. Gonzalez', 'Dale Schuurmans', 'Bo Dai'],
    year: 2023,
    type: 'conference',
    venueShort: 'ICLR 2023',
    venueFull: 'International Conference on Learning Representations (ICLR)',
    topics: ['RL & Control'],
    selected: true,
    venueUrl: 'https://openreview.net/forum?id=FBMLeaXpZN',
    venueLabel: 'OpenReview',
    arxivId: '2208.09515',
    codeUrl: 'https://github.com/spectral-rl/spectral-rl',
  },
  {
    id: 'ren2022noise',
    title: 'A Free Lunch from the Noise: Provable and Practical Exploration for Representation Learning',
    authors: ['Tongzheng Ren*', 'Tianjun Zhang*', 'Csaba Szepesvári', 'Bo Dai'],
    year: 2022,
    type: 'conference',
    venueShort: 'UAI 2022',
    venueFull: 'Proceedings of the 38th Conference on Uncertainty in Artificial Intelligence (UAI)',
    topics: ['RL & Control'],
    venueUrl: 'https://proceedings.mlr.press/v180/ren22a.html',
    venueLabel: 'PMLR',
    arxivId: '2111.11485',
    codeUrl: 'https://github.com/spectral-rl/spectral-rl',
  },
  {
    id: 'zhang2022contrastive-mdp',
    title: 'Making Linear MDPs Practical via Contrastive Representation Learning',
    authors: ['Tianjun Zhang*', 'Tongzheng Ren*', 'Sherry Yang', 'Joseph E. Gonzalez', 'Dale Schuurmans', 'Bo Dai'],
    year: 2022,
    type: 'conference',
    venueShort: 'ICML 2022',
    venueFull: 'Proceedings of the 39th International Conference on Machine Learning (ICML)',
    topics: ['RL & Control'],
    venueUrl: 'https://proceedings.mlr.press/v162/zhang22x.html',
    venueLabel: 'PMLR',
    arxivId: '2207.07150',
    codeUrl: 'https://github.com/spectral-rl/spectral-rl',
  },
  {
    id: 'yang2022sublinear',
    title: 'Linear Bandit Algorithms with Sublinear Time Complexity',
    authors: ['Shuo Yang', 'Tongzheng Ren', 'Sanjay Shakkottai', 'Eric Price', 'Inderjit S. Dhillon', 'Sujay Sanghavi'],
    year: 2022,
    type: 'conference',
    venueShort: 'ICML 2022',
    venueFull: 'Proceedings of the 39th International Conference on Machine Learning (ICML)',
    topics: ['RL & Control'],
    venueUrl: 'https://proceedings.mlr.press/v162/yang22m.html',
    venueLabel: 'PMLR',
    arxivId: '2103.02729',
  },
  {
    id: 'ren2022polyak',
    title: 'Towards Statistical and Computational Complexities of Polyak Step Size Gradient Descent',
    authors: ['Tongzheng Ren*', 'Fuheng Cui*', 'Alexia Atsidakou*', 'Sujay Sanghavi', 'Nhat Ho'],
    year: 2022,
    type: 'conference',
    venueShort: 'AISTATS 2022',
    venueFull: 'Proceedings of the 25th International Conference on Artificial Intelligence and Statistics (AISTATS)',
    topics: ['Optimization'],
    selected: true,
    venueUrl: 'https://proceedings.mlr.press/v151/ren22a.html',
    venueLabel: 'PMLR',
    arxivId: '2110.07810',
  },
  {
    id: 'li2022robust-mdp',
    title: 'Policy Learning for Robust Markov Decision Process with a Mismatched Generative Model',
    authors: ['Jialian Li', 'Tongzheng Ren', 'Dong Yan', 'Hang Su', 'Jun Zhu'],
    year: 2022,
    type: 'conference',
    venueShort: 'AAAI 2022',
    venueFull: 'Proceedings of the 36th AAAI Conference on Artificial Intelligence (AAAI)',
    topics: ['RL & Control'],
    venueUrl: 'https://ojs.aaai.org/index.php/AAAI/article/view/20705',
    venueLabel: 'AAAI',
    arxivId: '2203.06587',
  },
  {
    id: 'han2022hierarchical',
    title: 'Efficient Forecasting of Large-Scale Hierarchical Time Series via Multilevel Clustering',
    authors: ['Xing Han', 'Tongzheng Ren', 'Jing Hu', 'Joydeep Ghosh', 'Nhat Ho'],
    year: 2022,
    type: 'preprint',
    venueShort: 'arXiv 2022',
    venueFull: 'arXiv preprint arXiv:2205.14104',
    topics: ['Inference & Transport'],
    arxivId: '2205.14104',
  },
  {
    id: 'ren2022beyond-em',
    title: 'Beyond EM Algorithm on Over-specified Two-Component Location-Scale Gaussian Mixtures',
    authors: ['Tongzheng Ren*', 'Fuheng Cui*', 'Sujay Sanghavi', 'Nhat Ho'],
    year: 2022,
    type: 'preprint',
    venueShort: 'arXiv 2022',
    venueFull: 'arXiv preprint arXiv:2205.11078',
    topics: ['Optimization'],
    arxivId: '2205.11078',
  },
  {
    id: 'ho2022exponential',
    title: 'An Exponentially Increasing Step-size for Parameter Estimation in Statistical Models',
    authors: ['Nhat Ho', 'Tongzheng Ren', 'Sujay Sanghavi', 'Purnamrita Sarkar', 'Rachel Ward'],
    year: 2022,
    type: 'preprint',
    venueShort: 'arXiv 2022',
    venueFull: 'arXiv preprint arXiv:2205.07999',
    topics: ['Optimization'],
    arxivId: '2205.07999',
    note: 'Alphabetical author order',
  },
  {
    id: 'wang2021qbdiv',
    title: 'Quasi-Bayesian Dual Instrumental Variable Regression',
    authors: ['Ziyu Wang*', 'Yuhao Zhou*', 'Tongzheng Ren', 'Jun Zhu'],
    year: 2021,
    type: 'conference',
    venueShort: 'NeurIPS 2021',
    venueFull: 'Advances in Neural Information Processing Systems (NeurIPS)',
    topics: ['Causality & Games', 'Inference & Transport'],
    venueUrl: 'https://proceedings.neurips.cc/paper_files/paper/2021/hash/56a3107cad6611c8337ee36d178ca129-Abstract.html',
    venueLabel: 'NeurIPS',
    arxivId: '2106.08750',
    codeUrl: 'https://github.com/meta-inf/qbdiv',
  },
  {
    id: 'ren2021horizon-free',
    title: 'Nearly Horizon-Free Offline Reinforcement Learning',
    authors: ['Tongzheng Ren', 'Jialian Li', 'Bo Dai', 'Simon S. Du', 'Sujay Sanghavi'],
    year: 2021,
    type: 'conference',
    venueShort: 'NeurIPS 2021',
    venueFull: 'Advances in Neural Information Processing Systems (NeurIPS)',
    topics: ['RL & Control'],
    selected: true,
    venueUrl: 'https://proceedings.neurips.cc/paper_files/paper/2021/hash/8396b14c5dff55d13eea57487bf8ed26-Abstract.html',
    venueLabel: 'NeurIPS',
    arxivId: '2103.14077',
  },
  {
    id: 'xu2021ood',
    title: 'Unsupervised Out-of-Domain Detection via Pre-trained Transformers',
    authors: ['Keyang Xu', 'Tongzheng Ren', 'Shikun Zhang', 'Yihao Feng', 'Caiming Xiong'],
    year: 2021,
    type: 'conference',
    venueShort: 'ACL-IJCNLP 2021',
    venueFull: 'Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (ACL-IJCNLP)',
    topics: ['Deep Learning & Robustness'],
    venueUrl: 'https://doi.org/10.18653/v1/2021.acl-long.85',
    venueLabel: 'ACL',
    arxivId: '2106.00948',
  },
  {
    id: 'gong2021maxup',
    title: 'MaxUp: Lightweight Adversarial Training with Data Augmentation Improves Neural Network Training',
    authors: ['Chengyue Gong*', 'Tongzheng Ren*', 'Mao Ye', 'Qiang Liu'],
    year: 2021,
    type: 'conference',
    venueShort: 'CVPR 2021',
    venueFull: 'Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)',
    topics: ['Deep Learning & Robustness'],
    selected: true,
    venueUrl: 'https://openaccess.thecvf.com/content/CVPR2021/html/Gong_MaxUp_Lightweight_Adversarial_Training_With_Data_Augmentation_Improves_Neural_Network_CVPR_2021_paper.html',
    venueLabel: 'CVF',
    arxivId: '2002.09024',
  },
  {
    id: 'zou2021reward-shaping',
    title: 'Learning Task-Distribution Reward Shaping with Meta-Learning',
    authors: ['Haosheng Zou*', 'Tongzheng Ren*', 'Dong Yan', 'Hang Su', 'Jun Zhu'],
    year: 2021,
    type: 'conference',
    venueShort: 'AAAI 2021',
    venueFull: 'Proceedings of the 35th AAAI Conference on Artificial Intelligence (AAAI)',
    topics: ['RL & Control'],
    venueUrl: 'https://ojs.aaai.org/index.php/AAAI/article/view/17337',
    venueLabel: 'AAAI',
    arxivId: '1901.09330',
  },
  {
    id: 'yang2021combinatorial',
    title: 'Combinatorial Bandits without Total Order of Arms',
    authors: ['Shuo Yang', 'Tongzheng Ren', 'Inderjit S. Dhillon', 'Sujay Sanghavi'],
    year: 2021,
    type: 'preprint',
    venueShort: 'arXiv 2021',
    venueFull: 'arXiv preprint arXiv:2103.02741',
    topics: ['RL & Control'],
    arxivId: '2103.02741',
  },
  {
    id: 'ye2020stein',
    title: 'Stein Self-Repulsive Dynamics: Benefits from Past Samples',
    authors: ['Mao Ye*', 'Tongzheng Ren*', 'Qiang Liu'],
    year: 2020,
    type: 'conference',
    venueShort: 'NeurIPS 2020',
    venueFull: 'Advances in Neural Information Processing Systems (NeurIPS)',
    topics: ['Inference & Transport'],
    selected: true,
    venueUrl: 'https://proceedings.neurips.cc/paper_files/paper/2020/hash/023d0a5671efd29e80b4deef8262e297-Abstract.html',
    venueLabel: 'NeurIPS',
    arxivId: '2002.09070',
    codeUrl: 'https://github.com/lushleaf/Stein-Repulsive-Dynamics',
  },
  {
    id: 'wu2020weight-norm',
    title: 'Implicit Regularization and Convergence for Weight Normalization',
    authors: ['Xiaoxia Wu*', 'Edgar Dobriban*', 'Tongzheng Ren*', 'Shanshan Wu*', 'Zhiyuan Li', 'Suriya Gunasekar', 'Rachel Ward', 'Qiang Liu'],
    year: 2020,
    type: 'conference',
    venueShort: 'NeurIPS 2020',
    venueFull: 'Advances in Neural Information Processing Systems (NeurIPS)',
    topics: ['Optimization'],
    venueUrl: 'https://proceedings.neurips.cc/paper_files/paper/2020/hash/1de7d2b90d554be9f0db1c338e80197d-Abstract.html',
    venueLabel: 'NeurIPS',
    arxivId: '1911.07956',
  },
  {
    id: 'feng2020kernel-ope',
    title: 'Accountable Off-Policy Evaluation with Kernel Bellman Statistics',
    authors: ['Yihao Feng*', 'Tongzheng Ren*', 'Ziyang Tang', 'Qiang Liu'],
    year: 2020,
    type: 'conference',
    venueShort: 'ICML 2020',
    venueFull: 'Proceedings of the 37th International Conference on Machine Learning (ICML)',
    topics: ['RL & Control'],
    venueUrl: 'https://proceedings.mlr.press/v119/feng20d.html',
    venueLabel: 'PMLR',
    arxivId: '2008.06668',
  },
  {
    id: 'li2020stochastic-games',
    title: 'Exploration Analysis in Finite-Horizon Turn-based Stochastic Games',
    authors: ['Jialian Li', 'Yichi Zhou', 'Tongzheng Ren', 'Jun Zhu'],
    year: 2020,
    type: 'conference',
    venueShort: 'UAI 2020',
    venueFull: 'Proceedings of the 36th Conference on Uncertainty in Artificial Intelligence (UAI)',
    topics: ['Causality & Games', 'RL & Control'],
    venueUrl: 'https://proceedings.mlr.press/v124/li20a.html',
    venueLabel: 'PMLR',
  },
  {
    id: 'zhou2020lazy-cfr',
    title: 'Lazy-CFR: Fast and Near-Optimal Regret Minimization for Extensive Games with Imperfect Information',
    authors: ['Yichi Zhou', 'Tongzheng Ren', 'Jialian Li', 'Dong Yan', 'Jun Zhu'],
    year: 2020,
    type: 'conference',
    venueShort: 'ICLR 2020',
    venueFull: 'International Conference on Learning Representations (ICLR)',
    topics: ['Causality & Games'],
    venueUrl: 'https://openreview.net/pdf?id=rJx4p3NYDB',
    venueLabel: 'OpenReview',
    arxivId: '1810.04433',
  },
  {
    id: 'li2019robust-games',
    title: 'Learn a Robust Policy in Adversarial Games via Playing with an Expert Opponent',
    authors: ['Jialian Li', 'Tongzheng Ren', 'Hang Su', 'Jun Zhu'],
    year: 2019,
    type: 'conference',
    venueShort: 'AAMAS 2019',
    venueFull: 'Proceedings of the 18th International Conference on Autonomous Agents and MultiAgent Systems (AAMAS)',
    topics: ['Causality & Games'],
    venueUrl: 'https://doi.org/10.65109/nkef2868',
    venueLabel: 'AAMAS',
    note: 'Extended Abstract',
  },
  {
    id: 'wang2019fspo',
    title: 'Function Space Particle Optimization for Bayesian Neural Networks',
    authors: ['Ziyu Wang', 'Tongzheng Ren', 'Jun Zhu', 'Bo Zhang'],
    year: 2019,
    type: 'conference',
    venueShort: 'ICLR 2019',
    venueFull: 'International Conference on Learning Representations (ICLR)',
    topics: ['Inference & Transport'],
    venueUrl: 'https://openreview.net/pdf?id=BkgtDsCcKQ',
    venueLabel: 'OpenReview',
    arxivId: '1902.09754',
    codeUrl: 'https://github.com/thu-ml/fpovi',
  },
  {
    id: 'sun2018chinese',
    title: 'Learning to Write Stylized Chinese Characters by Reading a Handful of Examples',
    authors: ['Danyang Sun*', 'Tongzheng Ren*', 'Chongxuan Li', 'Hang Su', 'Jun Zhu'],
    year: 2018,
    type: 'conference',
    venueShort: 'IJCAI 2018',
    venueFull: 'Proceedings of the 27th International Joint Conference on Artificial Intelligence (IJCAI)',
    topics: ['Deep Learning & Robustness'],
    venueUrl: 'https://doi.org/10.24963/ijcai.2018/128',
    venueLabel: 'IJCAI',
    arxivId: '1712.06424',
  },
];

export function getArxivUrl(pub: Publication): string | undefined {
  return pub.arxivId ? `https://arxiv.org/abs/${pub.arxivId}` : undefined;
}

export function getPrimaryUrl(pub: Publication): string | undefined {
  return pub.venueUrl ?? getArxivUrl(pub);
}

export function formatBibtex(pub: Publication): string {
  const cleanAuthors = pub.authors.map((a) => a.replace(/\*$/, '')).join(' and ');
  const entryType =
    pub.type === 'journal' ? 'article' : pub.type === 'conference' ? 'inproceedings' : 'misc';
  const lines: string[] = [
    `@${entryType}{${pub.id},`,
    `  title={${pub.title}},`,
    `  author={${cleanAuthors}},`,
  ];

  if (pub.type === 'journal') {
    lines.push(`  journal={${pub.venueFull}},`);
  } else if (pub.type === 'conference') {
    lines.push(`  booktitle={${pub.venueFull}},`);
  }

  lines.push(`  year={${pub.year}},`);

  if (pub.bibExtra) {
    for (const [k, v] of Object.entries(pub.bibExtra)) {
      lines.push(`  ${k}={${v}},`);
    }
  }

  if (pub.arxivId) {
    lines.push(`  eprint={${pub.arxivId}},`);
    lines.push(`  archivePrefix={arXiv},`);
  }

  lines[lines.length - 1] = lines[lines.length - 1].replace(/,$/, '');
  lines.push('}');
  return lines.join('\n');
}

export function getPublicationById(id: string): Publication | undefined {
  return PUBLICATIONS.find((p) => p.id === id);
}

export function getPublicationCounts() {
  const journal = PUBLICATIONS.filter((p) => p.type === 'journal').length;
  const conference = PUBLICATIONS.filter((p) => p.type === 'conference').length;
  const preprint = PUBLICATIONS.filter((p) => p.type === 'preprint').length;
  return { total: PUBLICATIONS.length, journal, conference, preprint };
}
