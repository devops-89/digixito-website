"use client";
import { COLORS } from "@/utils/enum";
import { kessel } from "@/utils/fonts";
import { FAQ_CARD_DATA } from "@/utils/types";
import { Add, Remove } from "@mui/icons-material";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Typography,
} from "@mui/material";
import React, { SyntheticEvent, useState } from "react";

interface FAQ_PROPS {
  data: FAQ_CARD_DATA[];
  darkMode?: boolean;
}

const FaqQuestionCard = ({ data, darkMode = false }: FAQ_PROPS) => {
  const [expanded, setExpanded] = useState<string | false>("panel1");

  const handleChange =
    (panel: string) => (event: SyntheticEvent, newExpanded: boolean) => {
      setExpanded(newExpanded ? panel : false);
    };
  return (
    <Box>
      {data.map((val, i) => (
        <Accordion
          key={i}
          sx={{
            boxShadow: "none",
            backgroundColor: darkMode ? "transparent" : undefined,
            borderTop: i === 0 ? `1px solid ${darkMode ? "rgba(255,255,255,0.16)" : "#000"}` : "none",
            borderBottom: `1px solid ${darkMode ? "rgba(255,255,255,0.16)" : "#000"}`,
            borderRadius: 0,
            "& .Mui-paper": {
              borderRadius: 0,
            },
            "&.MuiAccordion-root::before": {
              backgroundColor: "transparent",
              opacity: 0,
            },
            "&.MuiAccordion-root:last-of-type": {
              borderBottomLeftRadius: 0,
              borderBottomRightRadius: 0,
            },
            "&.MuiAccordion-root:first-of-type": {
              borderTopLeftRadius: 0,
              borderTopRightRadius: 0,
            },
            mb: 4,
          }}
          expanded={expanded === `panel${i + 1}`}
          onChange={handleChange(`panel${i + 1}`)}
          // data-aos="fade-up"
          // data-aos-delay={i * 100}
        >
          <AccordionSummary
            expandIcon={
              expanded === `panel${i + 1}` ? (
                <Remove sx={{ color: darkMode ? "#4BBCE6" : COLORS.BLACK }} />
              ) : (
                <Add sx={{ color: darkMode ? COLORS.WHITE : COLORS.BLACK }} />
              )
            }
          >
            <Typography
              sx={{
                fontFamily: kessel.style.fontFamily,
                color: darkMode ? COLORS.WHITE : "#222",
                fontSize: { lg: 22, xs: 18 },
                fontWeight: 500,
              }}
            >
              {i + 1}. {val.question}
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Typography
              sx={{
                fontFamily: kessel.style.fontFamily,
                color: darkMode ? "rgba(255, 255, 255, 0.72)" : "#222",
                fontSize: { lg: 17, xs: 15 },
                fontWeight: 500,
                lineHeight: "28.5px",
              }}
            >
              {val.answer}
            </Typography>
          </AccordionDetails>
        </Accordion>
      ))}
    </Box>
  );
};

export default FaqQuestionCard;
