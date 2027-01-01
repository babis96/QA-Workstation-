// Generate reviewable cases from declared native constraints. No submission is performed.
export function formCases(field) {
  if (!field || typeof field !== 'object') throw Error('UQA_FIELD');
  if (field.disabled || field.readOnly || field.type === 'hidden') return [];
  const { type = 'text', required = false, minLength = -1, maxLength = -1 } = field;
  if (!['text','email','tel','url','number','date','textarea','password','checkbox'].includes(type))
    return [];
  if (![minLength,maxLength].every(n => Number.isSafeInteger(n) && n >= -1 && n <= 1024) ||
      (minLength >= 0 && maxLength >= 0 && minLength > maxLength)) throw Error('UQA_FIELD_LIMIT');
  const cases = [];
  const add = (name, value, valid) => cases.push({ name, value, valid });
  if (type === 'checkbox') {
    add('unchecked', false, !required); add('checked', true, true); return cases;
  }
  add('empty', '', !required);
  if (type === 'number') {
    // Number boundaries need an explicit step. Decimal arithmetic is left to a reviewed rule.
    const min = field.min === '' || field.min == null ? null : Number(field.min);
    const max = field.max === '' || field.max == null ? null : Number(field.max);
    const step = field.step === '' || field.step == null ? 1 : Number(field.step);
    if (![min,max].every(n => n === null || Number.isSafeInteger(n)) ||
        !Number.isSafeInteger(step) || step < 1 || (min !== null && max !== null && min > max))
      throw Error('UQA_NUMBER_RULE_REVIEW');
    const base = min ?? (field.valueAttribute === undefined ? 0 : Number(field.valueAttribute));
    if (!Number.isSafeInteger(base)) throw Error('UQA_NUMBER_RULE_REVIEW');
    const valid = n => (min === null || n >= min) && (max === null || n <= max) && (n-base)%step === 0;
    for (const [label,n] of [['base',base],['belowMin',min === null ? null : min-1],
      ['min',min],['max',max],['aboveMax',max === null ? null : max+1]]) {
      if (n !== null && Number.isSafeInteger(n)) add(label,String(n),valid(n));
    }
    return cases;
  }
  if (type === 'date') return cases; // Date ranges require an explicitly reviewed calendar.
  if (type === 'email') { add('validFormat','qa@example.test',true); add('invalidFormat','invalid',false); return cases; }
  if (type === 'url') { add('validFormat','https://example.test/',true); add('invalidFormat','invalid',false); return cases; }
  // Browser length validation applies to user edits. Generated values use ASCII to count UTF-16 units.
  const min = Math.max(0,minLength), max = maxLength;
  const sample='x'.repeat(Math.max(1,min));
  if(max<0||sample.length<=max)add('validText',sample,true);
  if (min > 0) {
    if (min > 1) add('belowMin','x'.repeat(min-1),false);
    add('min','x'.repeat(min),true);
  }
  if (max >= 0) {
    if (max >= min) add('max','x'.repeat(max),max > 0 || !required);
    add('aboveMax','x'.repeat(max+1),false);
  }
  return cases;
}
