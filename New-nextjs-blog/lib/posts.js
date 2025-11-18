//import fs from 'fs';
//import path from 'path';
import matter from 'gray-matter';
import { remark } from 'remark';
import html from 'remark-html';

// Before using got, run: npm install got@9.6.0
import got from 'got';

 const dataUrl = 
 "https://dev-srjc-fall-2025-cs55-13.pantheonsite.io/wp-json/twentytwentyone-child/v1/latest-posts/1";

 export async function getSortedPostsData() {
   //const fileNames = fs.readdirSync(postsDirectory);
  // const allPostsData = fileNames.map((fileName) => {
    // Remove ".md" from file name to get id
   // const id = fileName.replace(/\.md$/, '');
     //const fullPath = path.join(postsDirectory, fileName);
   // const fileContents = fs.readFileSync(fullPath, 'utf8');
   let jsonstring;
    try {
      //next line uses got synchronously to retrive via https our json data from wp site
      jsonstring = await got(dataUrl);
       console.log(jsonstring.body);
      // jsonstring =response.body;
    } catch (error) {
      jsonstring.body = [];
      console.log(error);
    }
     
  const jsonObj=JSON.parse(jsonstring.body);
  return jsonObj.map(post => {
    return{
      params: {
        id: post.ID.toString(),
        title: post.post_title,
      },
    }
  });



    // Use gray-matter to parse the post metadata section
    //const matterResult = matter(fileContents);
 
    // Combine the data with the id
   // return {
   //   id,
     // ...matterResult.data,
   // };
  //});
  // Sort posts by date
  
}
 
export async function getAllPostIds() {
   let jsonstring;
    try {
      //next line uses got synchronously to retrive via https our json data from wp site
      jsonstring = await got(dataUrl);
       console.log(jsonstring.body);
    } catch (error) {
      jsonstring.body = [];
      console.log(error);
    }
     
    const jsonObj=JSON.parse(jsonstring.body);

    jsonObj.sort(function(a, b) {
    return a.post_title.localecompare(b.post_title);
  });

    return jsonObj.map(item => {
      return {
        id: item.ID.toString(),
        title: item.post_title,
      }
    }
  );

  }
  //const fileNames = fs.readdirSync(postsDirectory);
 
  // Returns an array that looks like this:
  // [
  //   {
  //     params: {
  //       id: 'ssg-ssr'
  //     }
  //   },
  //   {
  //     params: {
  //       id: 'pre-rendering'
  //     }
  //   }
  //   {
  //     params: {
  //       id: 'fist-post'
  //     }
  //   }
  //   {
  //     params: {
  //       id: 'second-post'
  //     }
  //   }
  //   {
  //     params: {
  //       id: 'thrid-post'
  //     }
  //   }
  // ]
  
let response;
    try {
      response = await got(dataUrl);
       console.log(response.body);
    } catch (error) {
      response.body = [];
      console.log(error);
    }
export async function getPostData(id) {
 // const fullPath = path.join(postsDirectory, `${id}.md`);
 // const fileContents = fs.readFileSync(fullPath, 'utf8');
  let jsonstring;
    try {
      //next line uses got synchronously to retrive via https our json data from wp site
      jsonstring = await got(dataUrl);
       console.log(jsonstring.body);
    } catch (error) {
      jsonstring.body = [];
      console.log(error);
    }

  let response;
    try {
      response = await got(dataUrl);
       console.log(response.body);
    } catch (error) {
      response.body = [];
      console.log(error);
    }
  
 
}


  