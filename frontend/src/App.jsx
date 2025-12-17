import {
  Box,
  Container,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
  Button,
  CircularProgress
} from "@mui/material";
import './App.css'
import { useState } from "react";


function App() {

const [emailContent, setEmailContent] = useState('')
const [tone, setTone] = useState('')
const [generatedReply, setGeneratedReply] = useState('')
const [loading, setLoading] = useState(false)
const [error, setError] = useState('')

const handleSubmit =async ()=>{
 setLoading(true);
    setError("");
    setGeneratedReply("");

    try{
          const response = await fetch(
        "http://localhost:8080/api/email/generate",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            emailContent,
            tone,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to generate email");
      }

      const text = await response.text();
      setGeneratedReply(text);
      
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }

};

  return (
    <Container maxWidth ="md" sx={{py:4}}>
      <Typography variant='h3' component="h1" gutterBottom>
     Email Reply Generator
      </Typography>

      <Box sx={{mx:3}}>
        <TextField
        label="Original Email"
        placeholder="Paste the email you received..."
        multiline
        rows={6}
        fullWidth
        margin="normal"
        value={emailContent}
        onChange={(e) => setEmailContent(e.target.value)}
      />

     <FormControl fullWidth sx={{mb:2}}>
      <InputLabel>Tone (Optional)</InputLabel>
      <Select 
      value={tone || ''}
      label="Tone (Optional)"
      onChange={(e) =>setTone(e.target.value)}>
       <MenuItem value="">None</MenuItem>
       <MenuItem value="formal">Formal</MenuItem>
        <MenuItem value="friendly">Friendly</MenuItem>
        <MenuItem value="professional">Professional</MenuItem>
        <MenuItem value="polite">Polite</MenuItem>
      </Select>
     </FormControl>

         <Button
          variant="contained"
          fullWidth
          onClick={handleSubmit}
          disabled={loading || !emailContent}
          >
          {loading ? <CircularProgress size={24} /> : "Generate Reply"}
        </Button>
      </Box>

       {error && (
          <Typography color="error" sx={{ mt: 2 }}>
            {error}
          </Typography>
        )}
        {generatedReply && (
          <Box sx={{mt:3}}>
             <Typography variant="h6" gutterBottom>
              Generated Reply
            </Typography>
            <TextField
            fullWidth
            multiline
            rows={6}
            variant="outlined"
            value={generatedReply || ""}
            inputProps={{readOnly : true}}/>

            <Button variant="outlined" 
            sx={{mt:2}}
            onClick={() => navigator.clipboard.writeText(generatedReply)}>
            Copy to Clipboard </Button>
          </Box>
        )}
    </Container>
  )
}

export default App
