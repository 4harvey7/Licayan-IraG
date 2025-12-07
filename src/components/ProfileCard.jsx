import { Card, CardContent, Typography, Avatar, Box } from "@mui/material";

export default function ProfileCard({ name, about, picture }) {
  return (
    <Card sx={{ p:3, boxShadow:6, background:"#fdfdfd", borderRadius:3, maxWidth: 1000, margin: "auto"  }}>
      <CardContent sx={{ display:"flex", alignItems:"flex-start", gap:3 }}>
        
        {/* Avatar on the left */}
        <Avatar src={picture} alt={name} sx={{ width:100, height:100, borderRadius:"50%" }} />
        
        {/* Name on top, About under */}
        <Box>
          <Typography variant="h4" fontWeight={700} sx={{ color:"#222", mb:1 }}>{name}</Typography>
          <Typography sx={{ fontSize:"1rem", lineHeight:1.6, color:"#555" }}>{about}</Typography>
        </Box>

      </CardContent>
    </Card>
  );
}
