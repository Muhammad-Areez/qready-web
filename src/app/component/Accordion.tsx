// import React from 'react';
// import MuiAccordion from '@mui/material/Accordion';
// import AccordionActions from '@mui/material/AccordionActions';
// import AccordionSummary from '@mui/material/AccordionSummary';
// import AccordionDetails from '@mui/material/AccordionDetails';
// import Typography from '@mui/material/Typography';
// import { FaChevronDown } from 'react-icons/fa';
// import Button from '@mui/material/Button';

// const Accordion = ({ data }) => {
//   return (
//     <div className="listAcc mt-2">
//       {data.map((item, index) => (
//         <MuiAccordion key={index} defaultExpanded={item.defaultExpanded}>
//           <AccordionSummary
//             expandIcon={<FaChevronDown />}
//             aria-controls={`panel${index + 1}-content`}
//             id={`panel${index + 1}-header`}
//           >
//             <Typography component="span" className="title2">
//               {item.title}
//             </Typography>
//           </AccordionSummary>
//           <AccordionDetails>
//             <div className="text">{item.content}</div>
//           </AccordionDetails>
//           {item.actions && (
//             <AccordionActions>
//               {item.actions.map((action, idx) => (
//                 <Button key={idx} onClick={action.onClick}>
//                   {action.label}
//                 </Button>
//               ))}
//             </AccordionActions>
//           )}
//         </MuiAccordion>
//       ))}
//     </div>
//   );
// };

// export default Accordion;
import React from "react";
import MuiAccordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Typography from "@mui/material/Typography";
import { FaChevronDown } from "react-icons/fa";
import { Checkbox, FormControlLabel } from "@mui/material";

const Accordion = ({ data, customCheckboxView = false , checkedItems = {}, onCheckboxChange = () => {},}) => {
  return (
    <div className="listAcc mt-2">
      {data.map((item, index) => (
        customCheckboxView ? (
          <div key={index} className="checkboxRow">
            <FormControlLabel  
              label={item.title} 
              control={
                <Checkbox 
                  checked={checkedItems[item.title] || false}
                  onChange={(e) =>
                    onCheckboxChange(item.title, e.target.checked, item.services, item.value)
                  }
                />
              } 
            />
          </div>
        ) : (
          <MuiAccordion key={index}>
            <AccordionSummary expandIcon={<FaChevronDown />}>
              <Typography component="span" className="title2">
                {item.title}
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <div className="text">{item.content}</div>
            </AccordionDetails>
          </MuiAccordion>
        )
      ))}
    </div>
  );
};

export default Accordion;


