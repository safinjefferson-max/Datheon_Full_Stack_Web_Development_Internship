import React from 'react'
import Grid from '@mui/material/Grid'
import Typography from '@mui/material/Typography'
function Two() {
  return (
    <>
     
     <Grid
  container
  direction="column"
  sx={{
    backgroundColor: "#151515",
    minHeight: "90vh",
    color: "white",
     p: { xs: 2, md: 5 }
  }}
>
  <Typography variant="h3"  sx={{
    color: "white",
    fontWeight: "bold",
    mb: 2,
  }}>
    About Me
  </Typography>

  <Typography sx={{ mt: 2 }}>
    I am a passionate Full Stack Developer with experience in the MERN stack (MongoDB, Express.js, React.js, and Node.js). I enjoy building responsive web applications, learning new technologies, and solving real-world problems through code. This portfolio highlights my projects, skills, and achievements as a developer.
  </Typography>

   <Typography sx={{ mt: 2 }}>
          I completed my Bachelor of Engineering in Mechanical Engineering from
          Coimbatore Institute of Technology. Although my academic background is
          in Mechanical Engineering, my passion for software development led me
          to learn HTML, CSS, JavaScript, React, and modern web development
          practices.
        </Typography>

        <Typography sx={{ mt: 2 }}>
          I have experience developing responsive websites and continuously
          expanding my knowledge of front-end and back-end technologies. I enjoy
          solving problems, writing clean code, and learning new frameworks that
          help build efficient web applications.
        </Typography>

        <Typography sx={{ mt: 2 }}>
          Apart from programming, I enjoy learning new technologies, improving
          my coding skills, and working on projects that challenge me to become
          a better developer. My goal is to begin my career as a Full Stack
          Developer and contribute to innovative software solutions while
          growing as a professional.
        </Typography>

        <Typography variant="h3" sx={{ mt: 4,mb:2,color:"white",fontWeight:"bold" }}>
  Technical Skills
</Typography>

<ul style={{ marginTop: "16px", color: "white", lineHeight: "2" }}>
  <li>HTML5</li>
  <li>CSS3</li>
  <li>JavaScript</li>
  <li>React.js</li>
  <li>Node.js </li>
  <li>Express.js </li>
  <li>Sql</li>
  <li>GitHub</li>
  <li>C Programming</li>
</ul>
</Grid>
    </>
  )
}

export default Two
