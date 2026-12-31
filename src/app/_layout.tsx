import { Stack } from "expo-router";

export default function AppLayout() {
  return (
    <Stack>
      {/* Sample of what app layout looks like. Subject to change */}
      <Stack.Screen name="index" options={{ title: "My exams :)" }} />
      {/* <Stack.Screen name="exams/new" options={{ title: "New exam" }} />
      <Stack.Screen name="exams/[examId]" options={{ headerShown: false }} />
      <Stack.Screen name="admin" options={{ headerShown: false }} /> */}
    </Stack>
  );
}
