export default function imageValitators(e) {
  let { files } = e.target;
  if (files.length === 0) {
    return "Pic Field is Mendatory";
  } else if (files.length === 1) {
    const pic = files[0];
    if (pic.size > 1048576) {
      return "Pic size is more than 1mb. Please upload less than 1mb image";
    } else if (
      pic.type === "image/jpg" ||
      pic.type === "image/jpeg" ||
      pic.type === "image/png" ||
      pic.type === "image/gif" ||
      pic.type === "image/avif"
    ) {
      return "";
    } else {
      return "Pic Invalid. Please upload .jpg, .jpeg, .png, .gif, .avif image";
    }
  } else {
    let errorMessage = [];
    for (let index in Array.from(files)) {
      let pic = files[index];
      if (pic.size > 1048576) {
        errorMessage.push(
          `Pic${
            parseInt(index) + 1
          } size is more than 1mb. Please upload less than 1mb image`
        );
      } else if (
        pic.type === "image/jpg" ||
        pic.type === "image/jpeg" ||
        pic.type === "image/png" ||
        pic.type === "image/gif" ||
        pic.type === "image/avif"
      ) {
      } else {
        errorMessage.push(
          `Pic${
            parseInt(index) + 1
          } Invalid. Please upload .jpg, .jpeg, .png, .gif, .avif image`
        );
      }
      return errorMessage.length === 0 ? "" : errorMessage;
    }
  }
}
