#!/usr/bin/env node
import {readFileSync,statSync} from 'node:fs';
import {reviewLocalProduct} from '../lib/product-local-workflows.mjs';
try{
 const file=process.argv[2];
 if(!file||process.argv.length!==3||!statSync(file).isFile()||statSync(file).size>2_000_000)
  throw Error('LOCAL_REVIEW_FILE_REQUIRED');
 const input=JSON.parse(readFileSync(file,'utf8'));
 if(!input.scope||!input.review)throw Error('LOCAL_REVIEW_INVALID');
 console.log(JSON.stringify(reviewLocalProduct(input.scope,input.review),null,2));
}catch(error){console.error(error.message);process.exitCode=2;}
