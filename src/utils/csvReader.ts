import fs from 'fs'
import path from 'path';
import { parse } from 'csv-parse/sync';

export interface registerData{
    firstName:string;
    lastName:string;
    email:string;
    password:string;
    confirmPassword:string;
}

export function readRegisterData():registerData[]{
    const filepath =path.resolve(__dirname,'../test/test-data/registerData.csv')
    const filecontent=fs.readFileSync(filepath,'utf-8').replace(/^\uFEFF/, '');
    return parse(filecontent,{
        columns:true,
        skip_empty_lines:true,
        trim:true
    }) as registerData[];
}