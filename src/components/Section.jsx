import { Card, CardContent, Typography } from "@mui/material";

export default function Section({ title, children }) {
  return (
    <Card
      sx={{
        mt: 4,
        p: 2,
        boxShadow: 2,
        background: "#ffffffcc",
        backdropFilter: "blur(4px)",
      }}
    >
      <CardContent>
        <Typography variant="h6" fontWeight={700} sx={{ mb: 2, color: "#1a1a1a" }}>
          {title}
        </Typography>
        {children}
      </CardContent>
    </Card>
  );
}
