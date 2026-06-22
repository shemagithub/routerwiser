import { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import { Platform, Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useColors } from "@/hooks/useColors";

const TAB_CONFIG = [
  {
    name: "index",
    label: "Explore",
    icon: "compass-outline" as const,
    activeIcon: "compass" as const,
  },
  {
    name: "route",
    label: "Route",
    icon: "git-branch-outline" as const,
    activeIcon: "git-branch" as const,
  },
  {
    name: "learn",
    label: "Learn",
    icon: "school-outline" as const,
    activeIcon: "school" as const,
  },
  {
    name: "profile",
    label: "Profile",
    icon: "person-outline" as const,
    activeIcon: "person" as const,
  },
];

export function CustomTabBar({
  state,
  navigation,
}: BottomTabBarProps) {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const bottomPad = Platform.OS === "web" ? 34 : Math.max(insets.bottom, 8);

  return (
    <View
      style={[
        styles.wrapper,
        {
          backgroundColor: colors.tabBar,
          paddingBottom: bottomPad,
          borderTopColor: colors.border,
        },
      ]}
    >
      <View style={styles.pill}>
        {state.routes.map((route, index) => {
          const isFocused = state.index === index;
          const cfg = TAB_CONFIG[index] ?? TAB_CONFIG[0];

          const onPress = () => {
            const event = navigation.emit({
              type: "tabPress",
              target: route.key,
              canPreventDefault: true,
            });
            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          return (
            <Pressable
              key={route.key}
              onPress={onPress}
              style={[
                styles.tabItem,
                isFocused && {
                  backgroundColor: colors.primary,
                  borderRadius: 24,
                },
              ]}
            >
              <Ionicons
                name={isFocused ? cfg.activeIcon : cfg.icon}
                size={20}
                color={isFocused ? colors.primaryForeground : colors.mutedForeground}
              />
              <Text
                style={[
                  styles.label,
                  {
                    color: isFocused
                      ? colors.primaryForeground
                      : colors.mutedForeground,
                    fontWeight: isFocused ? "600" : "400",
                  },
                ]}
              >
                {cfg.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    borderTopWidth: 1,
    paddingTop: 8,
    paddingHorizontal: 12,
  },
  pill: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
  },
  tabItem: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 8,
    paddingHorizontal: 6,
    gap: 3,
    marginHorizontal: 2,
  },
  label: {
    fontSize: 10,
    letterSpacing: 0.3,
  },
});
