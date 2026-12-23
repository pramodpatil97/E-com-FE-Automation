
/* 
hooks concept : - to minimise the repetitve of code
It is special method used to setup and teardown process
- differemt types of hooks in playwright
1. test.beforeAll() -- it will get executed before any testcase
if u have 10 testcases to be executed in file, beforeAll will execute first and for one time
ex. Db connection, initiating logs
2. test,beforeEach -- it will run before everytestcase
if you have 10 testcases then it will run for 10times before eachnevery method
e.g precondition, opening browser
3. test.afterEach-- it will run after everytestcase
if you have 10 testcases then it will run for 10times after eachnevery method
e.g closing the browser
4.test.afterAll()-- it will get executed at the end of all testcases
if u have 10 testcases to be executed in file, afterAll will execute at the end of all testcases for one time
e.g report generation, DB connection termination

execution order for hooks:_
beforeAll>>beforeEach>>afterAll>>afterEach

*/
import{test,expect} from '@playwright/test'
test.beforeEach(async()=>{
    console.log('Before Each');
})
test.afterAll(async()=>{
    console.log('After All');
})
test.afterEach(async()=>{
    console.log('After Each');
})
test.beforeAll(async()=>{
    console.log('Before All');
})

test('test 1',async()=>{
    console.log('Testcase 1');
})
test('test 2',async()=>{
    console.log('Testcase 2');
})
test('test 3',async()=>{
    console.log('Testcase 3');
})
test('test 4',async()=>{
    console.log('Testcase 4');
})