

import { SafeAreaView, View, Text, Image, ScrollView, TouchableOpacity } from "react-native";
import { colors, radius, spacing, typography, componentRadius, componentElevation, elevation, layout } from "@/design-system/tokens";

export default function App() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.backgroundLight.secondary }}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={{
          backgroundColor: colors.brand.green,
          paddingTop: spacing[56],
          paddingBottom: spacing[64],
          paddingHorizontal: spacing[24],
          borderBottomLeftRadius: radius.xl,
          borderBottomRightRadius: radius.xl,
        }}>
          <Text style={{
            ...typography.h1,
            color: colors.white,
          }}>
            My Profile
          </Text>

          <Text style={{
            ...typography.bodyMedium,
            color: colors.neutral[200],
            marginTop: spacing[4],
          }}>
            Manage your account
          </Text>
        </View>

        {/* Profile Card */}
        <View style={{
          marginTop: -spacing[64],
          marginHorizontal: spacing[20],
          borderRadius: componentRadius.card,
          backgroundColor: colors.surface.surfaceElevated,
          padding: spacing[24],
          ...componentElevation.card,
        }}>
          <View style={{ alignItems: "center" }}>
            <Image
              source={{
                uri: "https://i.pravatar.cc/300",
              }}
              style={{
                height: 112,
                width: 112,
                borderRadius: radius.full,
              }}
            />

            <View style={{
              flexDirection: "row",
              alignItems: "center",
              marginTop: spacing[16],
            }}>
              <Text style={{
                ...typography.h2,
                color: colors.neutral[900],
              }}>
                Mohammed Hassen
              </Text>

              <View style={{
                marginLeft: spacing[8],
                borderRadius: componentRadius.badge,
                backgroundColor: colors.semantic.success,
                paddingHorizontal: spacing[8],
                paddingVertical: spacing[4],
              }}>
                <Text style={{
                  ...typography.labelSmall,
                  color: colors.white,
                  fontWeight: "700",
                }}>
                  VERIFIED
                </Text>
              </View>
            </View>

            <Text style={{
              ...typography.bodyMedium,
              color: colors.neutral[500],
              marginTop: spacing[8],
            }}>
              Passenger Account
            </Text>
          </View>

          {/* Contact */}
          <View style={{
            marginTop: spacing[32],
            gap: spacing[12],
          }}>
            <View style={{
              flexDirection: "row",
              justifyContent: "space-between",
            }}>
              <Text style={{
                ...typography.bodyMedium,
                color: colors.neutral[500],
              }}>
                Phone
              </Text>

              <Text style={{
                ...typography.bodyMedium,
                fontWeight: "600",
                color: colors.neutral[800],
              }}>
                +251 91 234 5678
              </Text>
            </View>

            <View style={{
              flexDirection: "row",
              justifyContent: "space-between",
            }}>
              <Text style={{
                ...typography.bodyMedium,
                color: colors.neutral[500],
              }}>
                Email
              </Text>

              <Text style={{
                ...typography.bodyMedium,
                fontWeight: "600",
                color: colors.neutral[800],
              }}>
                user@email.com
              </Text>
            </View>

            <View style={{
              flexDirection: "row",
              justifyContent: "space-between",
            }}>
              <Text style={{
                ...typography.bodyMedium,
                color: colors.neutral[500],
              }}>
                Member Since
              </Text>

              <Text style={{
                ...typography.bodyMedium,
                fontWeight: "600",
                color: colors.neutral[800],
              }}>
                Jan 2026
              </Text>
            </View>
          </View>
        </View>

        {/* Statistics */}
        <View style={{
          marginHorizontal: spacing[20],
          marginTop: spacing[24],
          flexDirection: "row",
          justifyContent: "space-between",
        }}>
          <View style={{
            flex: 1,
            borderRadius: componentRadius.card,
            backgroundColor: colors.surface.surfaceElevated,
            padding: spacing[20],
            marginRight: spacing[8],
            ...componentElevation.card,
          }}>
            <Text style={{
              ...typography.displayMedium,
              color: colors.brand.green,
            }}>
              4.9
            </Text>

            <Text style={{
              ...typography.bodyMedium,
              color: colors.neutral[500],
              marginTop: spacing[8],
            }}>
              Rating
            </Text>
          </View>

          <View style={{
            flex: 1,
            borderRadius: componentRadius.card,
            backgroundColor: colors.surface.surfaceElevated,
            padding: spacing[20],
            marginHorizontal: spacing[4],
            ...componentElevation.card,
          }}>
            <Text style={{
              ...typography.displayMedium,
              color: colors.semantic.success,
            }}>
              154
            </Text>

            <Text style={{
              ...typography.bodyMedium,
              color: colors.neutral[500],
              marginTop: spacing[8],
            }}>
              Trips
            </Text>
          </View>

          <View style={{
            flex: 1,
            borderRadius: componentRadius.card,
            backgroundColor: colors.surface.surfaceElevated,
            padding: spacing[20],
            marginLeft: spacing[8],
            ...componentElevation.card,
          }}>
            <Text style={{
              ...typography.displayMedium,
              color: colors.brand.gold,
            }}>
              ETB 1,250
            </Text>

            <Text style={{
              ...typography.bodyMedium,
              color: colors.neutral[500],
              marginTop: spacing[8],
            }}>
              Wallet
            </Text>
          </View>
        </View>

        {/* Menu */}
        <View style={{
          marginHorizontal: spacing[20],
          marginTop: spacing[32],
          borderRadius: componentRadius.card,
          backgroundColor: colors.surface.surfaceElevated,
          ...componentElevation.card,
        }}>
          {[
            "Personal Information",
            "Payment Methods",
            "Ride History",
            "Notifications",
            "Privacy & Security",
            "Help Center",
          ].map((item, index) => (
            <TouchableOpacity
              key={item}
              style={{
                borderBottomWidth: index < 5 ? 1 : 0,
                borderBottomColor: colors.neutral[100],
                paddingHorizontal: spacing[24],
                paddingVertical: spacing[20],
              }}
            >
              <View style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
              }}>
                <Text style={{
                  ...typography.bodyLarge,
                  color: colors.neutral[800],
                }}>
                  {item}
                </Text>

                <Text style={{
                  ...typography.bodyLarge,
                  color: colors.neutral[400],
                }}>
                  ›
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Logout */}
        <TouchableOpacity style={{
          marginHorizontal: spacing[20],
          marginTop: spacing[32],
          marginBottom: spacing[40],
          borderRadius: componentRadius.button,
          backgroundColor: colors.semantic.error,
          paddingVertical: spacing[16],
          ...componentElevation.buttonDefault,
        }}>
          <Text style={{
            ...typography.buttonLarge,
            color: colors.white,
            textAlign: "center",
          }}>
            Log Out
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}