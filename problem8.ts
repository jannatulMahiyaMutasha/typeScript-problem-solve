function validateAgeAsync(age: number): Promise<string> {
  return new Promise((resolve, reject) => {

    if (age >= 18) {
      setTimeout(() => {
        resolve("Access Granted");
      }, 1000);
    } else {
      reject(new Error("Access Denied: Must be 18 or older"));
    }

  });
}
validateAgeAsync(20)
  .then(result => console.log(result))
  .catch(error => console.log(error));

validateAgeAsync(15)
  .then(result => console.log(result))
  .catch(error => console.log(error));