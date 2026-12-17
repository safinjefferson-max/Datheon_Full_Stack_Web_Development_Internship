import React from 'react'
import Typography from '@mui/material/Typography'
import Grid from '@mui/material/Grid'

function Three() {
  return (
    <>
      <Grid
        container
        direction="column"
        sx={{
          backgroundColor: "#151515",
          minHeight: "600px",
          color: "blueviolet",
          p: 2,
          overflowX: "hidden",
        }}
      >
        <Typography variant="h4" sx={{color: "#c084fc"}}>
          Contact Me
        </Typography>

        <Typography sx={{ mt: 2,color:"white" }}>
          I'd love to hear from you! Whether you have an opportunity, a project,
          or just want to connect, feel free to reach out.
        </Typography>

        <Typography sx={{ mt: 3,color:"white"  }}>
          <span style={{ fontWeight: "bold" }}>Name:</span> Safin Jefferson A
        </Typography>

        <Typography sx={{ mt: 1,color:"white"  }}>
          <span style={{ fontWeight: "bold" }}>Email:</span>{" "}
          safinjefferson@gmail.com
        </Typography>

        <Typography sx={{ mt: 1,color:"white"  }}>
          <span style={{ fontWeight: "bold" }}>Phone:</span> +91 93611 21530
        </Typography>

        <Typography sx={{ mt: 1,color:"white"  }}>
          <span style={{ fontWeight: "bold" }}>Location:</span>{" "}
          Nagercoil, Tamil Nadu, India
        </Typography>

        <Typography sx={{ mt: 1,color:"white"  }}>
          <span style={{ fontWeight: "bold",color:"white"  }}>LinkedIn:</span>{" "}
          <a
            href="https://www.linkedin.com/in/safin-jefferson"
            target="_blank"
            rel="noopener noreferrer"
            style={{ wordBreak: "break-word",color:"white"  }}
          >
            linkedin.com/in/safin-jefferson
          </a>
        </Typography>

        <Typography variant="h5" sx={{ mt: 4,color: "#c084fc" }}>
          Send Me a Message
        </Typography>

        <form
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "15px",
            marginTop: "20px",
            width: "100%",
            maxWidth: "400px",
          }}
        >
          <input
            type="text"
            placeholder="Your Name"
            style={{
              width: "100%",
              padding: "10px",
              boxSizing: "border-box",
            }}
          />

          <input
            type="email"
            placeholder="Your Email"
            style={{
              width: "100%",
              padding: "10px",
              boxSizing: "border-box",
            }}
          />

          <input
            type="text"
            placeholder="Subject"
            style={{
              width: "100%",
              padding: "10px",
              boxSizing: "border-box",
            }}
          />

          <textarea
            rows="6"
            placeholder="Write your message here..."
            style={{
              width: "100%",
              padding: "10px",
              boxSizing: "border-box",
            }}
          ></textarea>

          <button
            type="submit"
            style={{
              padding: "10px",
              cursor: "pointer",
            }}
          >
            Send Message
          </button>
        </form>
      </Grid>
    </>
  )
}

export default Three