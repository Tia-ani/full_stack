import prisma from '../prisma/config.js'

export const createAuthor=async(req,res)=>{
    const {name,bio}=req.body

    const author= await prisma.author.create({
        data:{name,bio}
    })

    return res.status(200).json(author)
}

export const getAuthors=async(req,res)=>{
    const foundAuthors= await prisma.author.findMany({
        includes:{books:true}
    })
    return res.status(200).json(foundAuthors)
}























// import prisma from "../prisma/client.js";

// export const createAuthor = async (req, res) => {
//   const { name, bio } = req.body;

//   const author = await prisma.author.create({
//     data: { name, bio },
//   });

//   res.json(author);
// };

// export const getAuthors = async (req, res) => {
//   const authors = await prisma.author.findMany({
//     include: { books: true },
//   });
//   res.json(authors);
// };
