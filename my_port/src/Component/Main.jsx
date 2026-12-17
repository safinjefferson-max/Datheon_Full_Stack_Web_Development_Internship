
import React from 'react'
import Grid from '@mui/material/Grid'
import Typography from '@mui/material/Typography'
import { Link } from 'react-router-dom'

function Main() {
  return (
    <Grid
      container
      sx={{
        backgroundColor: "#101014",
        minHeight: "85px",
        alignItems: "center",
        px: { xs: 3, sm: 5, md: 10 },
        position: "sticky",
        top: 0,
        zIndex: 1000,
        borderBottom: "1px solid #25212e",
        boxShadow: "0 3px 15px rgba(0,0,0,0.3)"
      }}
    >
      <Grid size={{ xs: 4, md: 3 }}>
        <Typography
          sx={{
            color: "white",
            fontSize: "26px",
            fontWeight: "bold",
            letterSpacing: "1px"
          }}
        >
          Safin A<span style={{ color: "#a855f7" }}></span>
        </Typography>
      </Grid>

      <Grid
        size={{ xs: 8, md: 9 }}
        sx={{
          display: "flex",
          justifyContent: "flex-end",
          alignItems: "center",
          gap: { xs: 1, sm: 3, md: 4 }
        }}
      >
        <Link to="/" style={linkStyle}>Home</Link>
        <Link to="/two" style={linkStyle}>About</Link>
        <Link to="/projects" style={linkStyle}>Projects</Link>
        <Link to="/three" style={linkStyle}>Contact</Link>

        
      </Grid>
    </Grid>
  )
}

const linkStyle = {
  color: "#d4d4d8",
  textDecoration: "none",
  fontSize: "15px",
  fontWeight: "500",
  transition: "0.3s",
  whiteSpace: "nowrap"
}

export default Main
