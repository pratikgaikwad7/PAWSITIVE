import { Avatar, Box, Divider, Flex, Image, Text } from "@chakra-ui/react"
import { BsThreads, BsThreeDots } from "react-icons/bs"
import Actions from "../components/Actions"
import { useState } from "react"
import Comment from "../components/Comment"

const PostPage = () => {
  const [liked, setLiked] = useState(false);
  return (
    <>
    <Flex>
      <Flex  w={'full'} alignItems={'center'} gap={3}>
        <Avatar src="/po.jpg" size={'md'} name="tommy"/>
        <Flex>
          <Text fontSize={"sm"} fontWeight={"bold"}>TOMMY</Text>
          <Image src="/verified.png" w={4} h={4} ml={4}/>
        </Flex>

      </Flex>
      <Flex gap={4} alignItems={'center'} >
        <Text fontSize={'sm'} color={'gray.light'} > 1d</Text>
        <BsThreeDots/>
      </Flex>
    </Flex>
    <Text my={3}>THis is my first post</Text>
    
    <Box borderRadius={6} overflow={'hidden'} border={'1px solid'} borderColor={'gray.light'}>
                <Image src="/post3.jpg" w={'full'}/>
              </Box>
              <Flex gap={3} my={3}> 
              <Actions liked={liked} setLiked={setLiked}/>
              </Flex>
              <Flex gap={2} alignItems={'center'}>
                <Text color={'gray.light' } fontSize={'small'}>{200 +(liked ? 1 : 0)} likes</Text>
                <Text color={'gray.light'} fontSize={'small'}>123 replies</Text>
              </Flex>
              <Divider my={4} />
              <Comment
              comment='nice!!!!'
              comdate='2d'
              username='tyson'
              useravatar='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4ON2HrWrQPstoBHeN0wEdQEDLX1qEIc4F-QirV-mbe50mzNDgDOi4U7kuBwXUoni1Yl8&usqp=CAU'
              likes={100}
              />
              
              <Comment
              comment='coolll'
              comdate='1d'
              username='tyson'
              useravatar="https://d3544la1u8djza.cloudfront.net/APHI/Blog/2021/07-06/small+white+fluffy+dog+smiling+at+the+camera+in+close-up-min.jpg"
              likes={40}
              />

              <Comment
              comment='awwwww......'
              comdate='3d'
              likes={400}
              username='leo'
              
              useravatar='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4ON2HrWrQPstoBHeN0wEdQEDLX1qEIc4F-QirV-mbe50mzNDgDOi4U7kuBwXUoni1Yl8&usqp=CAU'
              />
              
    </>
  )
}

export default PostPage