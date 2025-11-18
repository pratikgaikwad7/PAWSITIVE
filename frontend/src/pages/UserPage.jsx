import UserHeader from "../components/UserHeader"
import UserPost from "../components/UserPost"

const UserPage = () => {
  return (<>
    <UserHeader/>
    <UserPost likes={'969k'} replies={'13k'} postImg="/post3.jpg" postTitle={'This is my first post.'}  />
    <UserPost likes={'100k'} replies={'83k'} postImg="/post1.webp" postTitle={'MUSIC ON!!!!.'}  />
    <UserPost likes={'96k'} replies={'23k'} postImg="/post2.jpeg" postTitle={'SMILE :).'}  />
    </>
  )
}

export default UserPage