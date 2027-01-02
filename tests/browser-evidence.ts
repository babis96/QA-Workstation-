import type {Browser,Page,TestInfo} from '@playwright/test';
import browserEvidence from '../lib/browser-evidence.cjs';

export function recordBrowserEvidence(browser:Browser,page:Page,info:TestInfo){
 const evidence=browserEvidence.captureBrowserEvidence(browser,page,info.project.use);
 if(evidence)info.annotations.push({type:'browser-evidence',description:JSON.stringify(evidence)});
}
