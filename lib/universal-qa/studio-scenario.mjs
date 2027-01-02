// Reviewed, declarative browser scenarios for owned fixtures. No code or arbitrary selectors.
const name = value => typeof value === 'string' && /^[a-z][a-z0-9_-]{0,63}$/.test(value);
const path = value => typeof value === 'string' && value.startsWith('/') && !value.startsWith('//') &&
  !/[?#%\\\u0000-\u0020]/.test(value) && !value.split('/').some(s => s === '.' || s === '..') &&
  new URL(value, 'https://scope.invalid').pathname === value;
const keys = (value, expected) => value && typeof value === 'object' && !Array.isArray(value) &&
  Object.keys(value).sort().join(',') === expected;
const text = value => typeof value === 'string' && value.length <= 256;

export function validateStudioScenario(input, allowedPaths) {
  if (!keys(input, 'steps,variables,version') || input.version !== 1 ||
      !input.variables || typeof input.variables !== 'object' || Array.isArray(input.variables) ||
      Object.keys(input.variables).length > 50 || !Array.isArray(input.steps) ||
      input.steps.length < 2 || input.steps.length > 100) throw Error('UQA_STUDIO_SCENARIO');
  for (const [key, value] of Object.entries(input.variables))
    if (!name(key) || !text(value)) throw Error('UQA_STUDIO_VARIABLE');
  const permitted = new Set(allowedPaths);
  for (const [index, step] of input.steps.entries()) {
    if (!step || typeof step !== 'object') throw Error('UQA_STUDIO_STEP');
    if (step.op === 'goto') {
      if (!keys(step, 'op,path') || !path(step.path) || !permitted.has(step.path))
        throw Error('UQA_STUDIO_PATH');
      continue;
    }
    if (index === 0 || !name(step.target)) throw Error('UQA_STUDIO_TARGET');
    if (['click'].includes(step.op)) {
      if (!keys(step, 'op,target')) throw Error('UQA_STUDIO_STEP');
    } else if (['fill','select','expectValue'].includes(step.op)) {
      if (!keys(step, 'op,target,variable') || !name(step.variable) ||
          !Object.hasOwn(input.variables, step.variable)) throw Error('UQA_STUDIO_VARIABLE');
    } else if (['expectText','expectVisible','check'].includes(step.op)) {
      if (!keys(step, 'op,target,value') || (step.op === 'expectText' ? !text(step.value) :
        typeof step.value !== 'boolean')) throw Error('UQA_STUDIO_STEP');
    } else throw Error('UQA_STUDIO_STEP');
  }
  if (input.steps[0].op !== 'goto' || !input.steps.some(s => s.op.startsWith('expect')))
    throw Error('UQA_STUDIO_ASSERTION_REQUIRED');
  return true;
}

// The recorder accepts only fixture elements with stable test IDs. Input values are
// never captured. A reviewed variable name must be supplied on each editable control.
export function installStudioRecorder() {
  const events = [];
  const record = entry => {
    if (events.length < 100) {
      events.push(entry);
      if (typeof window.__uqaEmit === 'function') window.__uqaEmit(entry).catch(()=>{});
    }
  };
  const targetOf = el => el instanceof Element ? el.closest('[data-testid]') : null;
  document.addEventListener('click', event => {
    const target = targetOf(event.target);
    if (!target || target.matches('input,textarea,select') ||
        !target.matches('button,a,[role=button]')) return;
    record({op:'click',target:target.getAttribute('data-testid')});
  }, true);
  document.addEventListener('change', event => {
    const target = targetOf(event.target);
    if (!target) return;
    const id = target.getAttribute('data-testid'), variable = target.getAttribute('data-uqa-variable');
    if (target.matches('input[type=checkbox]')) record({op:'check',target:id,value:target.checked});
    else if (variable && target.matches('select')) record({op:'select',target:id,variable});
    else if (variable && target.matches('input:not([type=password]):not([type=hidden]),textarea'))
      record({op:'fill',target:id,variable});
  }, true);
  Object.defineProperty(window, '__uqaStudioEvents', {value:events, configurable:false});
}
