'use strict';
function performLocalCheck(){
 if(process.env.QA_COVERAGE_TEST_SECRET!==undefined)throw Error('UNEXPECTED_SECRET');
 return 'LEGACY_COVERAGE_OK';
}
console.log(performLocalCheck());
