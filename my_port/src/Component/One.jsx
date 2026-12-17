
import React from 'react'
import Grid from '@mui/material/Grid'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import myPhoto from '../Assets/my_photo.png'
import resume from '../Assets/Safin_A.pdf'

function One() {
  return (
    <Grid
      container
      sx={{
        minHeight: "90vh",
        backgroundColor: "#101014",
        color: "white",
        alignItems: "center",
        px: { xs: 3, md: 12 },
        py: 6,
        overflow: "hidden"
      }}
    >
      <Grid
        size={{ xs: 12, md: 5 }}
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center"
        }}
      >
        <Grid
          sx={{
            width: { xs: "240px", sm: "300px", md: "340px" },
            height: { xs: "300px", sm: "360px", md: "410px" },
            borderRadius: "20px",
            overflow: "hidden",
            border: "2px solid #a855f7",
            boxShadow: "0 0 35px rgba(168,85,247,0.3)"
          }}
        >
          <img
            src={myPhoto}
            alt="Safin"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover"
            }}
          />
        </Grid>
      </Grid>

      <Grid
        size={{ xs: 12, md: 7 }}
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: { xs: "center", md: "flex-start" },
          textAlign: { xs: "center", md: "left" },
          mt: { xs: 5, md: 0 }
        }}
      >
        <Typography
          sx={{
            color: "#c084fc",
            fontSize: "18px",
            mb: 1
          }}
        >
          Hello, Welcome to my Portfolio
        </Typography>

        <Typography
          sx={{
            fontSize: { xs: "36px", md: "52px" },
            fontWeight: "bold",
            lineHeight: 1.2
          }}
        >
          Hi, I'm <span style={{ color: "#a855f7" }}>Safin A</span>
        </Typography>

        <Typography
          sx={{
            fontSize: { xs: "24px", md: "32px" },
            fontWeight: "bold",
            mt: 2,
            color: "#e4e4e7"
          }}
        >
          MERN Stack Developer
        </Typography>

        <Typography
          sx={{
            color: "#a1a1aa",
            fontSize: "16px",
            lineHeight: 1.9,
            mt: 3,
            maxWidth: "600px"
          }}
        >
          I'm a passionate Full Stack Developer interested in building
          responsive and user-friendly web applications. I enjoy working
          with React, JavaScript, Node.js and Express, and continuously
          improving my development skills through practical projects.
        </Typography>

        <Grid
          sx={{
            display: "flex",
            gap: 2,
            mt: 4,
            flexWrap: "wrap",
            justifyContent: { xs: "center", md: "flex-start" }
          }}
        >
          <Button
  component="a"
  href={resume}
  download="Safin_Jefferson_Resume.pdf"
  variant="contained"
  sx={{
    backgroundColor: "#9333ea",
    color: "white",
    px: 3,
    py: 1.3,
    textTransform: "none",
    "&:hover": {
      backgroundColor: "#7e22ce"
    }
  }}
>
  Download Resume
</Button>

          <Button
            component="a"
            href="https://github.com/safinjefferson-max"
            target="_blank"
            variant="outlined"
            sx={{
              color: "#c084fc",
              borderColor: "#a855f7",
              px: 3,
              textTransform: "none"
            }}
          >
            GitHub
          </Button>

          <Button
            component="a"
            href="https://www.linkedin.com/in/safin-jefferson"
            target="_blank"
            variant="outlined"
            sx={{
              color: "#c084fc",
              borderColor: "#a855f7",
              px: 3,
              textTransform: "none"
            }}
          >
            LinkedIn
          </Button>
        </Grid>
      </Grid>
    </Grid>
  )
}

export default One
