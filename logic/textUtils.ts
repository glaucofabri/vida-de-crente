
export const adjustGender = (text: string, sex: 'M' | 'F'): string => {
  if (sex === 'M') return text;
  
  // Replacements for adjectives found in game text
  return text
    .replace(/\bquebrado\b/g, 'quebrada')
    .replace(/\bsozinho\b/g, 'sozinha')
    .replace(/\bcurioso\b/g, 'curiosa')
    .replace(/\bcansado\b/g, 'cansada')
    .replace(/\bobrigado\b/g, 'obrigada')
    .replace(/\bchato\b/g, 'chata')
    .replace(/\bparado\b/g, 'parada')
    .replace(/\bseguro\b/g, 'segura')
    .replace(/\bpronto\b/g, 'pronta');
}
