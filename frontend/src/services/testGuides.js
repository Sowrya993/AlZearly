const nia = ['National Institute on Aging', 'https://www.nia.nih.gov/health/alzheimers-symptoms-and-diagnosis/how-alzheimers-disease-diagnosed']
const association = ['Alzheimer’s Association', 'https://www.alz.org/alzheimers-dementia/diagnosis/medical_tests']
const imaging = ['RadiologyInfo · Dementia imaging', 'https://www.radiologyinfo.org/en/info/dementia']

export const testGuides = {
  MMSE: { key:'mmse', photo:'clinical', clip:{ id:'1dTjlEMhOFI', title:'Mini-Mental State Examination (MMSE)', channel:'Dr James Gill' }, category:'clinical', sources:[association, nia] },
  MoCA: { key:'moca', photo:'moca', clip:{ id:'wO7n19KMveU', title:'Montreal Cognitive Assessment (MoCA): Administration and Scoring', channel:'ACTonALZ' }, category:'clinical', sources:[['MoCA Cognition', 'https://www.mocacognition.com/moca-tools/moca-paper-tests'], nia] },
  'Neuro exam': { key:'neuro', photo:'neuro', clip:{ id:'to9jZiQ-4zg', title:'Quick neurological exam for primary care', channel:'BMJ Learning' }, category:'clinical', sources:[['MedlinePlus · Neurological exam', 'https://medlineplus.gov/lab-tests/neurological-exam/'], association] },
  'Blood tests': { key:'blood', photo:'blood', clip:{ id:'n5m_qOy14VQ', title:'Biomarkers and How They Help Diagnose Dementia', channel:'National Institute on Aging' }, category:'lab', sources:[nia, association] },
  'CSF test': { key:'csf', photo:'lab', clip:{ id:'46LtIfZGlFI', title:'Lumbar Puncture Procedure – What to Expect', channel:'Stanford EdTech' }, category:'lab', sources:[['MedlinePlus · CSF analysis', 'https://medlineplus.gov/lab-tests/cerebrospinal-fluid-csf-analysis/'], nia] },
  'APOE gene': { key:'apoe', photo:'apoe', clip:{ id:'vYZ1RppCysQ', title:'Genetics and Alzheimer’s Disease', channel:'National Institute on Aging' }, category:'lab', sources:[['National Institute on Aging · Alzheimer’s genetics', 'https://www.nia.nih.gov/health/alzheimers-causes-and-risk-factors/alzheimers-disease-genetics-fact-sheet'], association] },
  'CT scan': { key:'ct', photo:'ct', clip:{ id:'IXge4sib8O4', title:'Understanding Your Head CT Report', channel:'RadiologyInfo.org' }, category:'scan', sources:[['RadiologyInfo · Head CT', 'https://www.radiologyinfo.org/en/info/headct'], imaging], video:'https://www.radiologyinfo.org/en/gallery/video/957' },
  'MRI scan': { key:'mri', photo:'scan', clip:{ id:'V7ihboNDEjM', title:'Understanding Your Brain MRI Report', channel:'RadiologyInfo.org' }, category:'scan', sources:[['RadiologyInfo · Alzheimer’s imaging', 'https://www.radiologyinfo.org/en/info/alzheimers'], imaging], video:'https://www.radiologyinfo.org/en/gallery/video/927' },
  'PET scan': { key:'pet', photo:'pet', clip:{ id:'q8IIy0zXHjo', title:'Diagnosing Alzheimer’s Disease with PET Scans', channel:'Yale Medicine' }, category:'scan', sources:[['RadiologyInfo · PET/CT', 'https://www.radiologyinfo.org/en/info/pet'], imaging], video:'https://www.radiologyinfo.org/en/gallery/video/965' },
}

const formatNumber = new Intl.NumberFormat('en-IN')
export const categoryOf = (test) => testGuides[test.short_name]?.category || 'clinical'
export const photoOf = (test) => `/editorial/tests-blue/${testGuides[test.short_name]?.key || 'hero'}.jpg`
export const secondPhotoOf = (guide) => `/editorial/test-${guide.photo}.jpg`
export const priceOf = (test) => `₹${formatNumber.format(test.cost_min)} – ₹${formatNumber.format(test.cost_max)}`
