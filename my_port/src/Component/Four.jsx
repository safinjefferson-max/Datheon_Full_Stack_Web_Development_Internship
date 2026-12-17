import React from "react";
import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
function Four() {
   const services = [
    {
      title: "💻 Front-End Development",
      description:
        "Build responsive and interactive websites using HTML, CSS, JavaScript, and React.",
    },
    {
      title: "⚛ React Development",
      description:
        "Develop dynamic single-page applications with reusable React components and routing.",
    },
    {
      title: "📱 Responsive Design",
      description:
        "Create mobile-friendly websites that work perfectly on desktops, tablets, and smartphones.",
    },
    {
      title: "🎨 UI Development",
      description:
        "Design clean and modern user interfaces using Material UI and best UI practices.",
    },
    {
      title: "🗄 Full Stack Development",
      description:
        "Build complete web applications using React, Node.js, Express.js, and MongoDB.",
    },
    {
      title: "🛠 Website Maintenance",
      description:
        "Fix bugs, improve performance, update features, and maintain existing websites.",
    },
  ];
  return (
    <>
    <Grid
      container
      sx={{
        backgroundColor: "#000",
        minHeight: "100vh",
        py: 8,
        px: { xs: 2, sm: 4, md: 8 },
      }}
    >
      {/* Heading */}
      <Grid size={12}>
        <Typography
          variant="h3"
          align="center"
          sx={{
            color: "blueviolet",
            fontWeight: "bold",
            mb: 2,
          }}
        >
          My Services
        </Typography>

        <Typography
          align="center"
          sx={{
            color: "white",
            maxWidth: "700px",
            mx: "auto",
            mb: 6,
          }}
        >
          I create modern, responsive, and user-friendly web applications
          focused on performance, clean code, and excellent user experience.
        </Typography>
      </Grid>

      {/* Service Cards */}
      {services.map((service, index) => (
        <Grid
          key={index}
          size={{
            xs: 12,
            sm: 6,
            md: 4,
          }}
          sx={{ p: 2 }}
        >
          <Card
            sx={{
              backgroundColor: "#1b1b1b",
              color: "white",
              height: "100%",
              borderRadius: 3,
              transition: "0.3s",
              "&:hover": {
                transform: "translateY(-8px)",
                boxShadow: "0 0 20px blueviolet",
              },
            }}
          >
            <CardContent>
              <Typography
                variant="h6"
                sx={{
                  color: "blueviolet",
                  fontWeight: "bold",
                  mb: 2,
                }}
              >
                {service.title}
              </Typography>

              <Typography
                variant="body2"
                sx={{
                  color: "#d3d3d3",
                  lineHeight: 1.8,
                }}
              >
                {service.description}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
     
    </>
  )
}

export default Four
