// class User{
//     public id:number;
//     public posts:Post[];
//     public followers:User[];
//     constructor(id:number){
//         this.id=id;
//         this.posts=[];
//         this.followers=[];
//     }
//     createPost(content:string):void{
//         let postId=this.posts.length+1;
//         let post=new Post(postId,this.id,content);
//         this.posts.push(post);
//     }
// }
// class Post{
//     public id:number;
//     public likes:number[];
//     public comments:_Comment[];
//     public userId:number;
//     public content:string;
//     constructor(id:number,userId:number,content:string){
//         this.id=id;
//         this.userId=userId;
//         this.content=content;
//         this.likes=[];
//         this.comments=[];
//     }
//     addLike(userId:number):void{
//         if(!this.likes.includes(userId)){
//             this.likes.push(userId);
//         }
//     }
//     addComment(comment:_Comment):void{
//         this.comments.push(comment);
//     }
// }
// class _Comment{
//     public id:number;
//     public userId:number;
//     public content:string;
//     public replices:_Comment[];
//     constructor(id:number,userId:number,content:string){
//         this.id=id;
//         this.userId=userId;
//         this.content=content;
//         this.replices=[];
//     }
//     addReply(reply:_Comment):void{
//         this.replices.push(reply);
//     }
// }
