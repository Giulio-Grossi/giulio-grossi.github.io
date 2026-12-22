// All the lists on the site live here. Edit this file to update it.
// Talks: [date "YYYY-MM", city on the map or "Online", event, title, type]
const SMAC = "SMaC: Spatial Matrix Completion methods";
const GUN = "Estimating the effects of heatwaves on gun violence in the US";
const BPS = "Bayesian principal stratification with longitudinal data and truncation by death";
const DSS = "Direct, spillover and spatial effects with panel data";
const BAL = "Balancing spatial confounding and spillovers in synthetic control designs";
const WAKE = "Climate wake-up calls: causal insights from German heatwaves";
const TALKS = [
  ["2026-06", "Roma", "SIS 2026", BAL, "Talk"],
  ["2026-05", "Salt Lake City", "ACIC 2026", BAL, "Talk"],
  ["2026-04", "Lucca", "CIML 2026", WAKE, "Invited talk"],
  ["2026-04", "Oxford", "EuroCIM 2026", BAL, "Poster"],
  ["2026-02", "Sassari", "University of Sassari", DSS, "Invited seminar"],
  ["2026-02", "Bergamo", "SIGNUM Final Workshop", DSS, "Invited talk"],
  ["2025-09", "Naples", "CLADAG 2025", WAKE, "Invited talk"],
  ["2025-06", "Genova", "SIS 2025", GUN, "Poster"],
  ["2025-05", "Trieste", "University of Trieste", DSS, "Invited seminar"],
  ["2025-05", "Detroit", "ACIC 2025", GUN, "Talk"],
  ["2025-05", "Cambridge", "NSAPH working group", "Distance-augmented priors for the synthetic control method", "Invited seminar"],
  ["2025-04", "Ghent", "EuroCIM 2025", GUN, "Poster"],
  ["2025-01", "Firenze", "BayesMeCOS final workshop", "On the use of the synthetic control method in clinical trials", "Talk"],
  ["2024-10", "Cambridge", "NSAPH working group", "Bayesian spatial synthetic control", "Invited seminar"],
  ["2024-07", "Venice", "ISBA 2024", SMAC, "Talk"],
  ["2024-06", "Bari", "SIS 2024", "Synthetic control method for adaptive clinical trials", "Talk"],
  ["2024-05", "Seattle", "ACIC 2024", SMAC, "Poster"],
  ["2024-03", "Online", "Online Causal Inference Seminar", SMAC, "Invited talk"],
  ["2024-02", "Copenhagen", "EuroCIM 2024", "Estimating the effect of the Iberian price cap using a Bayesian multivariate synthetic control approach", "Poster"],
  ["2024-02", "Firenze", "ICES 2024", "Estimating the effect of the Iberian price cap using a Bayesian multivariate synthetic control approach", "Talk"],
  ["2023-12", "Berlin", "CMStatistics 2023", SMAC, "Invited talk"],
  ["2023-11", "Online", "BAYSM-O 2023", SMAC, "Talk"],
  ["2023-09", "Roma", "StaTalk 2023", SMAC, "Invited talk"],
  ["2023-09", "Salerno", "CLADAG 2023", "AutoSynth: a synthetic index based on autoencoders", "Talk"],
  ["2023-09", "Bologna", "ASA 2023", "Assessing sub-urban frailties: the case of Florence", "Talk"],
  ["2023-06", "Ancona", "SIS 2023", SMAC, "Talk"],
  ["2023-06", "Firenze", "ABS – IMATI", SMAC, "Poster"],
  ["2023-04", "Oslo", "EuroCIM 2023", SMAC, "Poster"],
  ["2023-03", "Nashville", "ENAR 2023", "Direct and spillover effects using matrix completion methods", "Invited talk"],
  ["2022-12", "Firenze", "ICSDS 2022", SMAC, "Talk"],
  ["2022-09", "Gainesville", "University of Florida", "Direct and spillover effects using the synthetic control method", "Invited seminar"],
  ["2022-07", "Mannheim", "COMPIE 2022", "The policy is always greener: impact heterogeneity of Covid-19 vaccination lotteries in the US", "Talk"],
  ["2022-06", "Caserta", "SIS 2022", BPS, "Invited talk"],
  ["2022-06", "Kyoto", "EcoSta 2022", BPS, "Invited talk"],
  ["2021-07", "Paris", "École Polytechnique", "Synthetic control group methods in the presence of interference: towards a broader approach", "Invited seminar"],
  ["2020-09", "Online", "SIET", "Synthetic control group methods in the presence of interference: light rail and neighborhood retail", "Talk"],
  ["2020-04", "Oslo", "EuroCIM 2020", BPS, "Talk"],
  ["2019-07", "Trento", "6th Shadow Economy Conference", "Tax morale, institutional quality and personal aptitude on tax evasion behaviour", "Talk"],
  ["2019-03", "Bremen", "EuroCIM 2019", "Direct and spillover effects using the synthetic control method in presence of interference", "Talk"],
  ["2018-09", "Padova", "30th SIEP Conference", "An analysis over the public policies in fighting evasion, the car tax example", "Talk"],
  ["2018-04", "Firenze", "EuroCIM 2018", "Estimating the effect of a new tramway on commercial environment", "Poster"]
];
// Papers: [year, title, authors, venue, link or "", theme]
const doi = d => "https://doi.org/" + d;
const S = "Spatial causal inference", H = "Climate and health", P = "Policy and society", M = "Bayesian methods";
const PAPERS = [
  ["2026", "The geography of synthetic control under spatial confounding and interference", "G. Grossi", "In revision, Econometrics and Statistics. arXiv:2612.32471", "https://arxiv.org/abs/2612.32471", S],
  ["2026", "Spatial vertical regression for spatial panel data: Evaluating the effect of the Florentine tramway’s first line on commercial vitality", "G. Grossi, A. Mattei, G. Papadogeorgou", "Accepted, Journal of the Royal Statistical Society: Series A", doi("10.1093/jrsssa/qnag096"), S],
  ["2026", "Developing a synthetic socio-economic index through autoencoders: Evidence from Florence’s suburban areas", "G. Grossi, E. Rocco", "Social Indicators Research, 183, 28", doi("10.1007/s11205-026-03850-8"), P],
  ["2026", "Distance wise synthetic control method to adjust spatial confounding in panel datasets", "G. Grossi", "Statistical Science: From Theory to Applied Research III, Springer", doi("10.1007/978-3-032-30881-8_75"), S],
  ["2025", "Estimating the effects of heatwaves on health: A causal inference framework", "G. Grossi, L. Vanciu, V. Ballerini, D. Braun, F. J. Bargagli-Stoffi", "In revision, Journal of the Royal Statistical Society: Series A. arXiv:2511.11433", "https://arxiv.org/abs/2511.11433", H],
  ["2025", "Bayesian principal stratification with longitudinal data and truncation by death", "G. Grossi, M. Mariani, A. Mattei, F. Mealli", "Econometrics and Statistics, 1–12", doi("10.1016/j.ecosta.2025.01.003"), M],
  ["2025", "Direct and spillover effects of a new tramway line on the commercial vitality of peripheral streets: A synthetic-control approach", "G. Grossi, M. Mariani, A. Mattei, P. Lattarulo, Ö. Öner", "Journal of the Royal Statistical Society: Series A, 188(1), 223–240", doi("10.1093/jrsssa/qnae032"), S],
  ["2025", "Bayesian synthetic control with spatially augmented priors", "G. Grossi, L. Vanciu, F. J. Bargagli-Stoffi", "Statistics for Innovation III, Springer", doi("10.1007/978-3-031-95995-0_64"), S],
  ["2025", "Synthetic control method for clinical trials and precision medicine", "V. Ballerini, G. Grossi", "Methodological and Applied Statistics and Demography IV, Springer", doi("10.1007/978-3-031-64447-4_27"), H],
  ["2025", "On the use of simulations in the construction of composite indexes", "G. Grossi, E. Rocco", "Methodological and Applied Statistics and Demography IV, Springer", doi("10.1007/978-3-031-64447-4_26"), P],
  ["", "When everyone plays their part: Quality of government and inter-institutional cooperation in combating tax evasion", "A. Angeli, G. Grossi, P. Lattarulo, M. G. Pazienza", "In revision, Economia Politica", "", P],
  ["2024", "Earmarking taxation and compliance: Some evidence from car ownership in Italy", "L. Barile, G. Grossi, P. Lattarulo, M. G. Pazienza", "Economies, 12(9), 246", doi("10.3390/economies12090246"), P],
  ["2024", "Estimating the effects of the Iberian price cap using a Bayesian multivariate synthetic control approach", "G. Grossi", "Statistical Analysis of Complex Economic Data, 118–121, Bonechi", "", M],
  ["2023", "The policy is always greener: Impact heterogeneity of Covid-19 vaccination lotteries in the US", "G. Grossi", "Statistical Methods & Applications, 32(4), 1351–1375", doi("10.1007/s10260-023-00709-x"), H],
  ["2023", "Assessing the sub-urban frailties: The case of Florence", "G. Dugheri, G. Grossi, E. Rocco", "Statistica Applicata, 35(3) Supplement, 213–218", doi("10.26398/asaproc.0034"), P],
  ["2023", "SMaC: Spatial Matrix Completion method", "G. Grossi, A. Mattei, G. Papadogeorgou", "SIS 2023 Book of Short Papers, 697–701, Pearson", "", S],
  ["2023", "AutoSynth Index: A synthetic indicator for socio-economic development based on autoencoders", "G. Grossi, E. Rocco", "CLADAG 2023 Book of Abstracts and Short Papers, 507–510", "", P]
];
// Career: [start, end (decimal years), role, place, dates]. Red bars are current.
const CAREER = [
  [2026.67, 2027.67, "Postdoctoral researcher, impact of FESR funding for tourism and audiovisual production", "University of Florence", "Sep 2026 – Aug 2027"],
  [2026.25, 2026.42, "Visiting researcher, Biostatistics", "UCLA", "Apr – May 2026"],
  [2024.92, 2026.5, "Postdoctoral researcher, SPARKLING", "University of Florence", "Dec 2024 – Jun 2026"],
  [2024.75, 2025.83, "Research collaborator", "Harvard T.H. Chan School of Public Health", "Oct 2024 – Oct 2025"],
  [2023.92, 2024.99, "Postdoctoral researcher, BayesMeCOS", "University of Florence", "Dec 2023 – Dec 2024"],
  [2023.08, 2023.92, "Postdoctoral researcher, socio-economic measurement", "University of Florence", "Feb – Nov 2023"],
  [2022.67, 2022.99, "Visiting scholar, Statistics", "University of Florida", "Fall 2022"],
  [2019, 2024, "Ph.D. in Statistics", "University of Florence", "2019 – 2023"],
  [2017.5, 2019.9, "Fellow, then research fellow", "IRPET, Florence", "Jul 2017 – Nov 2019"],
  [2017.08, 2017.58, "Fellow", "CIEO, Faro", "Feb – Jul 2017"],
  [2014, 2018, "M.Sc. in Economics and Development", "University of Florence", "2014 – 2017"]
];
