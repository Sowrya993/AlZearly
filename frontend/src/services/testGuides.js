const nia = ['National Institute on Aging', 'https://www.nia.nih.gov/health/alzheimers-symptoms-and-diagnosis/how-alzheimers-disease-diagnosed']
const association = ['Alzheimer’s Association', 'https://www.alz.org/alzheimers-dementia/diagnosis/medical_tests']
const imaging = ['RadiologyInfo · Dementia imaging', 'https://www.radiologyinfo.org/en/info/dementia']

export const testGuides = {
  MMSE: { key:'mmse', category:'clinical', sources:[association, nia] },
  MoCA: { key:'moca', category:'clinical', sources:[['MoCA Cognition', 'https://www.mocacognition.com/moca-tools/moca-paper-tests'], nia] },
  'Neuro exam': { key:'neuro', category:'clinical', sources:[['MedlinePlus · Neurological exam', 'https://medlineplus.gov/lab-tests/neurological-exam/'], association] },
  'Blood tests': { key:'blood', category:'lab', sources:[nia, association] },
  'CSF test': { key:'csf', category:'lab', sources:[['MedlinePlus · CSF analysis', 'https://medlineplus.gov/lab-tests/cerebrospinal-fluid-csf-analysis/'], nia] },
  'APOE gene': { key:'apoe', category:'lab', sources:[['National Institute on Aging · Alzheimer’s genetics', 'https://www.nia.nih.gov/health/alzheimers-causes-and-risk-factors/alzheimers-disease-genetics-fact-sheet'], association] },
  'CT scan': { key:'ct', category:'scan', sources:[['RadiologyInfo · Head CT', 'https://www.radiologyinfo.org/en/info/headct'], imaging], video:'https://www.radiologyinfo.org/en/gallery/video/957' },
  'MRI scan': { key:'mri', category:'scan', sources:[['RadiologyInfo · Alzheimer’s imaging', 'https://www.radiologyinfo.org/en/info/alzheimers'], imaging], video:'https://www.radiologyinfo.org/en/gallery/video/927' },
  'PET scan': { key:'pet', category:'scan', sources:[['RadiologyInfo · PET/CT', 'https://www.radiologyinfo.org/en/info/pet'], imaging], video:'https://www.radiologyinfo.org/en/gallery/video/965' },
}

const formatNumber = new Intl.NumberFormat('en-IN')
export const categoryOf = (test) => testGuides[test.short_name]?.category || 'clinical'
export const photoOf = (test) => `/editorial/tests-blue/${testGuides[test.short_name]?.key || 'hero'}.jpg`
export const priceOf = (test) => `₹${formatNumber.format(test.cost_min)} – ₹${formatNumber.format(test.cost_max)}`
