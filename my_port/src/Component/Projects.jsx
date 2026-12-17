
import React from 'react'
import Grid from '@mui/material/Grid'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'

function Projects() {

  const projects = [
    {
      title: "Students List",
      description: "A student management application that allows users to add, view, edit and delete student records.",
      tech: "React, Node.js, Express, MySQL",
      link: "https://github.com/safinjefferson-max/students-list"
    },
    {
      title: "Cinema & Football Blog",
      description: "A blog website featuring cinema and football articles with separate sections and an admin dashboard for managing posts.",
      tech: "React, JavaScript, CSS",
      link: "https://github.com/safinjefferson-max/cinema-football-blog"
    },
    {
      title: "Task Manager",
      description: "A task management application that allows users to create, update, delete and manage tasks with categories, due dates and completion status.",
      tech: "React, Node.js, Express, MySQL"
    },
    {
      title: "E-Commerce Website",
      description: "An e-commerce application designed to allow users to browse products, view product details and manage their shopping experience.",
      tech: "React, Node.js, Express, MySQL"
    }
  ]

  return (
    <Grid
      container
      sx={{
        backgroundColor: "#101014",
        minHeight: "100vh",
        px: { xs: 3, md: 10 },
        py: 8,
        justifyContent: "center"
      }}
    >
      <Grid size={12}>
        <Typography
          variant="h3"
          align="center"
          sx={{
            color: "#c084fc",
            fontWeight: "bold",
            mb: 2
          }}
        >
          My Projects
        </Typography>

        <Typography
          align="center"
          sx={{
            color: "#a1a1aa",
            mb: 6
          }}
        >
          Some of the projects I have developed during my learning journey.
        </Typography>
      </Grid>

      {projects.map((project, index) => (
        <Grid
          key={index}
          size={{ xs: 12, sm: 6, md: 5 }}
          sx={{ p: 2 }}
        >
          <Card
            sx={{
              backgroundColor: "#1b1b22",
              color: "white",
              height: "100%",
              border: "1px solid #30243d",
              borderRadius: 3,
              transition: "0.3s",
              "&:hover": {
                transform: "translateY(-7px)",
                boxShadow: "0 0 20px rgba(168,85,247,0.3)",
                borderColor: "#a855f7"
              }
            }}
          >
            <CardContent sx={{ p: 3 }}>
              <Typography
                variant="h5"
                sx={{
                  color: "#c084fc",
                  fontWeight: "bold",
                  mb: 2
                }}
              >
                {project.title}
              </Typography>

              <Typography
                sx={{
                  color: "#d4d4d8",
                  lineHeight: 1.8,
                  mb: 3
                }}
              >
                {project.description}
              </Typography>

              <Typography
                sx={{
                  color: "#a78bfa",
                  fontSize: "14px",
                  mb: 3
                }}
              >
                {project.tech}
              </Typography>

              {project.link && (
                <Button
                  component="a"
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="outlined"
                  sx={{
                    color: "#c084fc",
                    borderColor: "#a855f7",
                    textTransform: "none",
                    "&:hover": {
                      backgroundColor: "#9333ea",
                      color: "white"
                    }
                  }}
                >
                  View Project
                </Button>
              )}
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  )
}

export default Projects
