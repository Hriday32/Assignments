const admin = {
  messaging: () => ({
    send: (message: any) => {
      console.log("Mock Firebase send disabled");
      return Promise.resolve("mock-id");
    }
  })
} as any;

export {
  admin
}
