import { Circle, G, Path, Text as SvgText } from "react-native-svg";
import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Svg from "react-native-svg";
import { Dimensions } from "react-native";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

interface Coord {
  latitude: number;
  longitude: number;
}

interface Stop {
  id: string;
  name: string;
  status: "completed" | "current" | "locked";
  coordinate: Coord;
}

interface Props {
  stops: Stop[];
  traceProgress: number;
}

const W = SCREEN_WIDTH - 32;
const H = 220;
const PAD = 32;

const LAT_MIN = -1.98;
const LAT_MAX = -1.46;
const LON_MIN = 29.32;
const LON_MAX = 30.1;

function toSvg(coord: Coord): { x: number; y: number } {
  return {
    x: PAD + ((coord.longitude - LON_MIN) / (LON_MAX - LON_MIN)) * (W - PAD * 2),
    y: PAD + ((coord.latitude - LAT_MIN) / (LAT_MAX - LAT_MIN)) * (H - PAD * 2),
  };
}

function pathStr(pts: { x: number; y: number }[]): string {
  if (pts.length < 2) return "";
  let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
  for (let i = 1; i < pts.length; i++) {
    d += ` L ${pts[i].x.toFixed(1)} ${pts[i].y.toFixed(1)}`;
  }
  return d;
}

function interpolate(a: Coord, b: Coord, steps: number): Coord[] {
  return Array.from({ length: steps + 1 }, (_, i) => ({
    latitude: a.latitude + (b.latitude - a.latitude) * (i / steps),
    longitude: a.longitude + (b.longitude - a.longitude) * (i / steps),
  }));
}

export default function RouteMap({ stops, traceProgress }: Props) {
  const reversed = [...stops].reverse();

  const allCoords: Coord[] = [];
  for (let i = 0; i < reversed.length - 1; i++) {
    const seg = interpolate(reversed[i].coordinate, reversed[i + 1].coordinate, 10);
    allCoords.push(...(i === 0 ? seg : seg.slice(1)));
  }

  const completedCount = stops.filter(
    (s) => s.status === "completed" || s.status === "current"
  ).length;
  const completedStops = reversed.slice(0, completedCount + 1);
  const completedCoords: Coord[] = [];
  for (let i = 0; i < completedStops.length - 1; i++) {
    const seg = interpolate(
      completedStops[i].coordinate,
      completedStops[i + 1].coordinate,
      10
    );
    completedCoords.push(...(i === 0 ? seg : seg.slice(1)));
  }

  const visibleCount = Math.max(2, Math.floor(traceProgress * completedCoords.length));
  const visiblePts = completedCoords.slice(0, visibleCount).map(toSvg);
  const allPts = allCoords.map(toSvg);

  return (
    <View style={styles.container}>
      <Svg width={W} height={H}>
        <Path
          d={pathStr(allPts)}
          stroke="#2A3826"
          strokeWidth={4}
          fill="none"
          strokeDasharray="7,5"
          strokeLinecap="round"
        />
        {visiblePts.length >= 2 && (
          <>
            <Path
              d={pathStr(visiblePts)}
              stroke="rgba(125,176,104,0.3)"
              strokeWidth={14}
              fill="none"
              strokeLinecap="round"
            />
            <Path
              d={pathStr(visiblePts)}
              stroke="#7DB068"
              strokeWidth={6}
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </>
        )}
        {reversed.map((stop) => {
          const { x, y } = toSvg(stop.coordinate);
          const isDone = stop.status === "completed";
          const isCur = stop.status === "current";
          const isLock = stop.status === "locked";
          return (
            <G key={stop.id}>
              {isCur && (
                <Circle cx={x} cy={y} r={20} fill="rgba(125,176,104,0.2)" />
              )}
              <Circle
                cx={x}
                cy={y}
                r={isCur ? 13 : 9}
                fill={isDone || isCur ? "#7DB068" : "#243020"}
                stroke={isLock ? "#2A3826" : "#9FCC88"}
                strokeWidth={2}
              />
              <SvgText
                x={x}
                y={y - (isCur ? 20 : 16)}
                textAnchor="middle"
                fontSize={isCur ? 10 : 9}
                fill={isLock ? "#4A6040" : "#FFFFFF"}
                fontWeight={isCur ? "700" : "400"}
              >
                {stop.name}
              </SvgText>
            </G>
          );
        })}
      </Svg>
      <View style={styles.hint}>
        <Ionicons name="phone-portrait-outline" size={11} color="#4A6040" />
        <Text style={styles.hintText}>Open in Expo Go for interactive map</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1A2416",
    alignItems: "center",
    justifyContent: "center",
  },
  hint: {
    position: "absolute",
    bottom: 10,
    right: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  hintText: {
    fontSize: 10,
    color: "#4A6040",
    fontFamily: "Inter_400Regular",
  },
});
