export type RootStackParamList = {
  Home: undefined;
  CreateScript: undefined;
  Teleprompter: {
    script: {
      id: string;
      title: string;
      content: string;
      createdAt: string;
    };
  };
};
