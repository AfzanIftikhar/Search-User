let people = [
  {
    name: "Ahmed Khan",
    image: "https://plus.unsplash.com/premium_photo-1678197937465-bdbc4ed95815?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8cGVyc29ufGVufDB8fDB8fHww",
    bio: "A full-stack developer from Lahore who loves building scalable web apps."
  },
  {
    name: "Fatima Zahra",
    image: "https://plus.unsplash.com/premium_photo-1690407617542-2f210cf20d7e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cGVyc29ufGVufDB8fDB8fHww",
    bio: "A UI/UX designer based in Karachi, passionate about minimalistic design."
  },
  {
    name: "Usman Ali",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHBlcnNvbnxlbnwwfHwwfHx8MA%3D%3D",
    bio: "A mobile app developer from Islamabad with expertise in Flutter."
  },
  {
    name: "Ayesha Siddiqui",
    image: "https://images.unsplash.com/photo-1554151228-14d9def656e4?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHBlcnNvbnxlbnwwfHwwfHx8MA%3D%3D",
    bio: "A digital marketer from Multan working with multiple e-commerce brands."
  },
  {
    name: "Bilal Iqbal",
    image: "https://plus.unsplash.com/premium_photo-1671656349322-41de944d259b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fHBlcnNvbnxlbnwwfHwwfHx8MA%3D%3D",
    bio: "An AI enthusiast and researcher from Peshawar."
  },
  {
    name: "Zainab Bukhari",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cGVyc29ufGVufDB8fDB8fHww",
    bio: "A content writer and blogger focusing on Pakistani culture and society."
  },
  {
    name: "Hassan Raza",
    image: "https://plus.unsplash.com/premium_photo-1664541336896-b3d5f7dec9a3?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NjJ8fHBlcnNvbnxlbnwwfHwwfHx8MA%3D%3D",
    bio: "A DevOps engineer from Faisalabad with a love for automation tools."
  },
  {
    name: "Mariam Javed",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fHBlcnNvbnxlbnwwfHwwfHx8MA%3D%3D",
    bio: "A freelance graphic designer working from Rawalpindi."
  },
  {
    name: "Tariq Mehmood",
    image: "https://images.unsplash.com/photo-1637589274892-9bc2d5200eab?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cGVyc29uJTIwcGFraXN0YW5pfGVufDB8fDB8fHww",
    bio: "An entrepreneur running a startup in Lahore's IT hub."
  },
  {
    name: "Noor Fatima",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8cGVyc29ufGVufDB8fDB8fHww",
    bio: "An environmentalist advocating for clean water in Sindh."
  },
  {
    name: "Hamza Yousaf",
    image: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjl8fHBlcnNvbnxlbnwwfHwwfHx8MA%3D%3D",
    bio: "A game developer from Quetta passionate about VR games."
  },
  {
    name: "Areeba Khalid",
    image: "https://plus.unsplash.com/premium_photo-1673287635678-8d812deb4fc2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NzB8fHBlcnNvbnxlbnwwfHwwfHx8MA%3D%3D",
    bio: "A physics teacher from Swat who inspires young girls in STEM."
  },
  {
    name: "Shahbaz Qureshi",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzZ8fHBlcnNvbnxlbnwwfHwwfHx8MA%3D%3D",
    bio: "A cybersecurity expert working with NGOs in Pakistan."
  },
  {
    name: "Nimra Tariq",
    image: "https://images.unsplash.com/photo-1525134479668-1bee5c7c6845?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Njh8fHBlcnNvbnxlbnwwfHwwfHx8MA%3D%3D",
    bio: "A social media influencer spreading positivity and tech awareness."
  },
  {
    name: "Imran Haider",
    image: "https://plus.unsplash.com/premium_photo-1689629870780-5d0e655383e6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NzR8fHBlcnNvbnxlbnwwfHwwfHx8MA%3D%3D",
    bio: "A backend developer building APIs for fintech apps in Pakistan."
  },
  {
    name: "Hina Aslam",
    image: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8ODN8fHBlcnNvbnxlbnwwfHwwfHx8MA%3D%3D",
    bio: "An NGO worker focused on education in rural Punjab."
  },
  {
    name: "Saad Anwar",
    image: "https://plus.unsplash.com/premium_photo-1674777843203-da3ebb9fbca0?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8ODJ8fHBlcnNvbnxlbnwwfHwwfHx8MA%3D%3D",
    bio: "A web designer with a love for cultural heritage preservation."
  },
  {
    name: "Bushra Saeed",
    image: "https://images.unsplash.com/photo-1542206395-9feb3edaa68d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NzZ8fHBlcnNvbnxlbnwwfHwwfHx8MA%3D%3D",
    bio: "A software engineering student from NUST Islamabad."
  },
  {
    name: "Zeeshan Malik",
    image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nzd8fHBlcnNvbnxlbnwwfHwwfHx8MA%3D%3D",
    bio: "A YouTube content creator making tech tutorials in Urdu."
  },
  {
    name: "Mahnoor Ahmed",
    image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NjN8fHBlcnNvbnxlbnwwfHwwfHx8MA%3D%3D",
    bio: "A data science intern working remotely from Gilgit."
  }
];

let inp = document.querySelector("#inp");

let cards = document.querySelector(".cards")

function ShowUser(arr){

    arr.forEach((val) => {

    let card =    document.createElement("div");
    card.classList.add("card");

    let img = document.createElement("img");
    img.src = val.image
    img.classList.add("bg-image")

    let content = document.createElement("div")
    content.classList.add("content");

    let heading = document.createElement("h3")
    heading.innerText = val.name;

    let para = document.createElement("p")
    para.innerText = val.bio;


    content.append(heading, para);
    card.append(img, content);
    cards.appendChild(card);
        
    });


}

ShowUser(people)




inp.addEventListener("input" , function(){

    let user = people.filter(function(val1){

        return val1.name.startsWith(inp.value)

    })

    cards.innerHTML = " "

    ShowUser(user)


})