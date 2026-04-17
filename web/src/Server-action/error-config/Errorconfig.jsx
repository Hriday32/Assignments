export const PostErrorConfig = ({error, entityNameFormatted}) =>{
  let errorMessage = `Error Creating ${entityNameFormatted}`;

  if(error.includes("User already exists")){
    errorMessage = "This email is already registered. Please use another";
  }
  else if(error.includes("Duplicate entry")){
    errorMessage = "This entry already exists. Please use another";
  }
  return errorMessage;
}

export const PatchErrorConfig = ({ error }) => {
  switch (error) {
  }
};