import {test,expect} from '@playwright/test';
import { BaseApiPage } from '../../Crm/core/BaseApiPage';   

test('api testing ', async ({request}) =>{
    const res = await request.get('https://jsonplaceholder.typicode.com/posts/1');

    expect(res.status()).toBe(200) 
    const body = await res.json();
    console.log(body)  
})

test('get param', async ({request}) =>{
    const res = await request.get("https://jsonplaceholder.typicode.com/posts/" , {params :{id:1}})

    expect(res).toBeOK();

    const body = await res.json()
    expect(body.length).toBeGreaterThan(0)
    for(const part of body){
        expect(part.id).toBe(1)
    }
})

test('post an request' ,async ({request}) =>{
    const payload ={title:"hello", body:"this is body part", userId:1};  
    const res = await request.post("https://jsonplaceholder.typicode.com/posts" , {data:payload});
    expect(res.status()).toBe(201)
    const body = await res.json()
    expect(await res.json()).toMatchObject(payload)
})

test('put an request', async({request}) =>{
    const payload ={title:"new title", body:"new data is updated", userId:1,id:101};
    const res = await request.put("https://jsonplaceholder.typicode.com/posts/1", {data:payload})
    expect(res.status()).toBe(200)
    //expect(await res.json()).toMatchObject(payload)
})

test('delete an user', async ({request})=>{
    const res = await request.delete("https://jsonplaceholder.typicode.com/posts/1")
    expect(res.status()).toBe(200)
})