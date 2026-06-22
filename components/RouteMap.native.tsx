import { Ionicons } from "@expo/vector-icons";
import { useEffect, useRef } from "react";
import { Animated, Easing, StyleSheet, Text, View } from "react-native";
import MapView, { Marker, Polyline } from "react-native-maps";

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

const DARK_MAP_STYLE = [
  { elementType: "geometry", stylers: [{ color: "#1a2416" }] },
  { elementType: "labels.text.stroke", stylers: [{ color: "#1a2416" }] },
  { elementType: "labels.text.fill", stylers: [{ color: "#7DB068" }] },
  { featureType: "administrative", elementType: "geometry", stylers: [{ color: "#2d3e29" }] },
  { featureType: "road", elementType: "geometry", stylers: [{ color: "#38503a" }] },
  { featureType: "road.highway", elementType: "geometry", stylers: [{ color: "#4d6b4f" }] },
  { featureType: "water", elementType: "geometry", stylers: [{ color: "#1e3a3a" }] },
  { featureType: "poi", elementType: "geometry", stylers: [{ color: "#243020" }] },
  { featureType: "poi.park", elementType: "geometry", stylers: [{ color: "#2d3e29" }] },
  { featureType: "landscape", elementType: "geometry", stylers: [{ color: "#1a2416" }] },
];

const MAP_REGION = {
  latitude: -1.72,
  longitude: 29.71,
  latitudeDelta: 0.72,
  longitudeDelta: 1.05,
};

function interpolate(a: Coord, b: Coord, steps: number): Coord[] {
  return Array.from({ length: steps + 1 }, (_, i) => ({
    latitude: a.latitude + (b.latitude - a.latitude) * (i / steps),
    longitude: a.longitude + (b.longitude - a.longitude) * (i / steps),
  }));
}

function buildCoords(stops: Stop[]): Coord[] {
  const reversed = [...stops].reverse();
  const coords: Coord[] = [];
  for (let i = 0; i < reversed.length - 1; i++) {
    const seg = interpolate(reversed[i].coordinate, reversed[i + 1].coordinate, 12);
    coords.push(...(i === 0 ? seg : seg.slice(1)));
  }
  return coords;
}

export default function RouteMap({ stops, traceProgress }: Props) {
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const currentStop = stops.find((s) => s.status === "current");

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.7,
          duration: 900,
          easing: Easing.out(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 900,
          easing: Easing.in(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, [pulseAnim]);

  const allCoords = buildCoords(stops);

  const completedAndCurrent = stops.filter(
    (s) => s.status === "completed" || s.status === "current"
  );
  const forTrace = [...completedAndCurrent];
  const nextLocked = stops.find((s) => s.status === "locked");
  if (nextLocked) forTrace.push(nextLocked);
  const completedCoords = buildCoords(forTrace);

  const lockedStart = stops.find((s) => s.status === "locked");
  const lockedStops = stops.filter((s) => s.status === "locked");
  const futureCoords =
    lockedStops.length >= 2 ? buildCoords(lockedStops) : [];

  const visibleCount = Math.max(2, Math.floor(traceProgress * completedCoords.length));
  const visibleCoords = completedCoords.slice(0, visibleCount);

  return (
    <MapView
      style={styles.map}
      region={MAP_REGION}
      customMapStyle={DARK_MAP_STYLE}
      userInterfaceStyle="dark"
      showsUserLocation={false}
      showsCompass={false}
      showsScale={false}
      showsTraffic={false}
      toolbarEnabled={false}
    >
      {/* Full faded background path */}
      <Polyline
        coordinates={allCoords}
        strokeColor="rgba(42,56,38,0.6)"
        strokeWidth={4}
        lineDashPattern={[8, 6]}
      />

      {/* Glow layer on completed route */}
      {visibleCoords.length >= 2 && (
        <Polyline
          coordinates={visibleCoords}
          strokeColor="rgba(125,176,104,0.28)"
          strokeWidth={16}
        />
      )}

      {/* Main traced route line */}
      {visibleCoords.length >= 2 && (
        <Polyline
          coordinates={visibleCoords}
          strokeColor="#7DB068"
          strokeWidth={6}
          lineCap="round"
          lineJoin="round"
        />
      )}

      {/* Future locked route dashed */}
      {futureCoords.length >= 2 && (
        <Polyline
          coordinates={futureCoords}
          strokeColor="#3A5030"
          strokeWidth={4}
          lineDashPattern={[6, 8]}
        />
      )}

      {/* Stop markers */}
      {stops.map((stop) => (
        <Marker
          key={stop.id}
          coordinate={stop.coordinate}
          anchor={{ x: 0.5, y: 0.5 }}
          tracksViewChanges={false}
        >
          <View
            style={[
              styles.dot,
              stop.status === "completed" && styles.dotDone,
              stop.status === "current" && styles.dotCurrent,
              stop.status === "locked" && styles.dotLocked,
            ]}
          >
            {stop.status === "completed" && (
              <Ionicons name="checkmark" size={8} color="#1A2416" />
            )}
            {stop.status === "current" && (
              <Ionicons name="star" size={8} color="#1A2416" />
            )}
          </View>
        </Marker>
      ))}

      {/* Pulsing ring around current position */}
      {currentStop && (
        <Marker
          key="pulse"
          coordinate={currentStop.coordinate}
          anchor={{ x: 0.5, y: 0.5 }}
          tracksViewChanges
        >
          <Animated.View
            style={[
              styles.pulseRing,
              {
                transform: [{ scale: pulseAnim }],
                opacity: pulseAnim.interpolate({
                  inputRange: [1, 1.7],
                  outputRange: [0.85, 0],
                }),
              },
            ]}
          />
        </Marker>
      )}

      {/* City name callouts */}
      {stops.map((stop) => (
        <Marker
          key={`lbl-${stop.id}`}
          coordinate={stop.coordinate}
          anchor={{ x: 0.5, y: 2.4 }}
          tracksViewChanges={false}
        >
          <View
            style={[
              styles.callout,
              stop.status === "current" && styles.calloutCurrent,
              stop.status === "locked" && { opacity: 0.5 },
            ]}
          >
            <Text style={styles.calloutText}>{stop.name}</Text>
          </View>
        </Marker>
      ))}
    </MapView>
  );
}

const styles = StyleSheet.create({
  map: { flex: 1 },
  dot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },
  dotDone: { backgroundColor: "#7DB068" },
  dotCurrent: { backgroundColor: "#7DB068", width: 22, height: 22, borderRadius: 11 },
  dotLocked: { backgroundColor: "#243020", borderColor: "#4A6040" },
  pulseRing: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 3,
    borderColor: "#7DB068",
    backgroundColor: "transparent",
  },
  callout: {
    backgroundColor: "rgba(26,36,22,0.92)",
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderWidth: 1,
    borderColor: "#2A3826",
  },
  calloutCurrent: { borderColor: "#7DB068" },
  calloutText: { fontSize: 9, color: "#FFFFFF", fontWeight: "600" },
});
