import { Container, Box, Typography } from "@mui/material";
import ProfileCard from "../components/ProfileCard";
import Section from "../components/Section";
import profiles from "../data/profiles";

export default function HomePage() {
  return (
    <Container maxWidth={false} disableGutters >
      {profiles.map((p, index) => (
        <Box
        id={`profile-${index}`}
          key={index}
          sx={{
            height: "100vh",
            display: "flex",
            flexDirection: "row",
            width: "100vw",          // fill screen left-to-right
          }}
        >
          {/* LEFT SIDE */}
          <Box
            sx={{
              flex: 1,                // takes full left half
              bgcolor: "#12314e",
              color: "white",
              p: 3,
              display: "flex",
              flexDirection: "column",
              height: "100%",
            }}
          >
            <ProfileCard
              name={p.name}
              about={p.about}
              picture={p.picture}
            />

            <Section title="Skills">
              {p.skills.map((s, i) => (
                <Typography key={i}>• {s}</Typography>
              ))}
            </Section>

            <Section title="Interests">
              {p.interests.map((i, x) => (
                <Typography key={x}>• {i}</Typography>
              ))}
            </Section>
          </Box>

          {/* RIGHT SIDE */}
          <Box
            sx={{
              flex: 1,                // takes full right half
              bgcolor: "white",
              p: 3,
              display: "flex",
              flexDirection: "column",
              height: "100%",
            }}
          >
            <Typography
              variant="h4"
              fontWeight={700}
              textAlign="center"
              sx={{ mb: 2 }}
            >
              Professional Profile
            </Typography>

            <Section title="Experience">
              <Typography>{p.experience}</Typography>
            </Section>

            <Section title="Education">
              {p.education.map((s, j) => (
                <Typography key={j}>• {s}</Typography>
              ))}
            </Section>

            <Section title="Projects">
              {p.projects.map((pr, k) => (
                <Typography key={k}>• {pr}</Typography>
              ))}
            </Section>
          </Box>
        </Box>
      ))}
    </Container>
  );
}
