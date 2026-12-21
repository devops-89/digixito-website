import { COLORS } from "@/utils/enum";
import { LocationPin } from "@mui/icons-material";
import {
  Box,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Stack,
  Typography,
} from "@mui/material";
import React from "react";
import address from "@/contact-us/carbon_location.svg";
import Image from "next/image";
import { kessel, monument } from "@/utils/fonts";
import { CONTACT_CARD_PROPS } from "@/utils/types";
const ContactCard = ({ img, heading, description }: CONTACT_CARD_PROPS) => {
  return (
    <Box>
      <List>
        <ListItem alignItems="flex-start">
          <ListItemAvatar
            sx={{
              minWidth: 30,
              backgroundColor: COLORS.BLACK,
              color: COLORS.PRIMARY,
              borderRadius: "50%",
              width: 60,
              height: 60,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              mt: 0.5,
            }}
          >
            <Image src={img} alt="" width={30} />
          </ListItemAvatar>
          <ListItemText
            primary={heading}
            secondary={
              Array.isArray(description) ? (
                <Stack spacing={1.25} sx={{ mt: 1.25 }} component="span">
                  {description.map((item, idx) => (
                    <Box
                      key={idx}
                      component="span"
                      sx={{
                        display: "grid",
                        gridTemplateColumns: { xs: "1fr", sm: "130px 1fr" },
                        gap: { xs: 0.25, sm: 1.5 },
                        alignItems: "baseline",
                        fontFamily: kessel.style.fontFamily,
                        fontSize: { lg: 15, xs: 14 },
                        lineHeight: "22px",
                      }}
                    >
                      <Typography
                        component="span"
                        sx={{
                          fontFamily: kessel.style.fontFamily,
                          fontWeight: 700,
                          fontSize: { lg: 13, xs: 12 },
                          letterSpacing: "0.04em",
                          color: COLORS.BLACK,
                        }}
                      >
                        {item.label}
                      </Typography>
                      <Typography
                        component="span"
                        sx={{
                          fontFamily: kessel.style.fontFamily,
                          fontWeight: 400,
                          fontSize: { lg: 15, xs: 14 },
                          lineHeight: "22px",
                          color: "rgba(0, 0, 0, 0.78)",
                        }}
                      >
                        {item.value}
                      </Typography>
                    </Box>
                  ))}
                </Stack>
              ) : (
                description
              )
            }
            sx={{ ml: 3 }}
            slotProps={{
              primary: {
                fontSize: { lg: 23, xs: 20, sm: 20 },
                fontFamily: monument.style.fontFamily,
                fontWeight: 400,
              },
              secondary: {
                fontSize: { lg: 14, xs: 12, sm: 12 },
                fontFamily: monument.style.fontFamily,
                fontWeight: 500,
                lineHeight: { lg: "30px", xs: "20px", sm: "20px" },
                letterSpacing: "-0.48px",
              },
            }}
          />
        </ListItem>
      </List>
    </Box>
  );
};

export default ContactCard;
