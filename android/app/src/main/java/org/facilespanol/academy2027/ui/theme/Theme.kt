package org.facilespanol.academy2027.ui.theme

import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Typography
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.sp

// Official Permanent Hablamos Fácil Visual Identity:
// Deep Navy Blue + Elegant Metallic Gold + Turquoise / Muted Green / Blue-Gray accents
val NavyDeep = Color(0xFF0A1628)
val NavyMid = Color(0xFF122645)
val NavyLight = Color(0xFF1D3A66)
val NavySurface = Color(0xFF10213B)
val NavySoft = Color(0xFFE7EEF7)

// Metallic Gold
val GoldPrimary = Color(0xFFC9A227)
val GoldBright = Color(0xFFE8C85E)
val GoldDark = Color(0xFF967312)
val GoldSoft = Color(0xFFFBF3D6)

// Supporting palette
val TurquoiseAccent = Color(0xFF1F8A8C)
val TurquoiseSoft = Color(0xFFE0F2F2)
val MutedGreen = Color(0xFF2E6F5E)
val MutedGreenSoft = Color(0xFFE5F2EE)
val BlueGray = Color(0xFF4C607A)
val BlueGraySoft = Color(0xFFECF0F5)

// Surfaces & Neutrals
val CreamBackground = Color(0xFFF4F6FA)
val CreamCard = Color(0xFFFFFFFF)
val CreamBorder = Color(0xFFD8E0EC)
val CreamSurfaceMuted = Color(0xFFEBEEF5)

// Semantic aliases so all existing screens inherit Deep Navy Blue & Gold consistently
val DarkGreen = NavyDeep
val DarkGreenMid = NavyMid
val DarkGreenLight = NavyLight
val DarkGreenSurface = NavySurface
val DarkGreenSoft = NavySoft

val RoyalNavy = NavyDeep
val RoyalNavySoft = NavyLight

val RubyRed = Color(0xFFB3261E)
val RubyRedLight = Color(0xFFC93830)
val RubyRedSoft = Color(0xFFFCECEC)

val TextPrimary = Color(0xFF0F1B2E)
val TextSecondary = Color(0xFF52637A)

val NavyGradientBrush = Brush.horizontalGradient(
    listOf(NavyDeep, NavyMid, NavyLight)
)

val EmeraldGradientBrush = NavyGradientBrush

val GoldGradientBrush = Brush.horizontalGradient(
    listOf(GoldDark, GoldPrimary, GoldBright)
)

private val HablamosColorScheme = lightColorScheme(
    primary = NavyDeep,
    onPrimary = Color.White,
    primaryContainer = NavyMid,
    onPrimaryContainer = GoldBright,
    secondary = GoldPrimary,
    onSecondary = NavyDeep,
    secondaryContainer = GoldSoft,
    onSecondaryContainer = NavyDeep,
    tertiary = TurquoiseAccent,
    onTertiary = Color.White,
    background = CreamBackground,
    onBackground = TextPrimary,
    surface = CreamCard,
    onSurface = TextPrimary,
    surfaceVariant = CreamSurfaceMuted,
    onSurfaceVariant = TextSecondary,
    outline = CreamBorder,
    error = RubyRed,
    onError = Color.White
)

private val HablamosTypography = Typography(
    headlineLarge = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.ExtraBold,
        fontSize = 24.sp,
        lineHeight = 32.sp,
        color = TextPrimary
    ),
    headlineMedium = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.Bold,
        fontSize = 20.sp,
        lineHeight = 28.sp,
        color = TextPrimary
    ),
    titleLarge = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.Bold,
        fontSize = 18.sp,
        lineHeight = 25.sp,
        color = TextPrimary
    ),
    titleMedium = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.SemiBold,
        fontSize = 15.sp,
        lineHeight = 22.sp,
        color = TextPrimary
    ),
    titleSmall = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.SemiBold,
        fontSize = 14.sp,
        lineHeight = 20.sp,
        color = TextPrimary
    ),
    bodyLarge = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.Normal,
        fontSize = 14.sp,
        lineHeight = 22.sp,
        color = TextPrimary
    ),
    bodyMedium = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.Normal,
        fontSize = 13.sp,
        lineHeight = 20.sp,
        color = TextSecondary
    ),
    labelLarge = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.Bold,
        fontSize = 13.sp,
        lineHeight = 18.sp
    ),
    labelMedium = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.SemiBold,
        fontSize = 12.sp,
        lineHeight = 16.sp
    ),
    labelSmall = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.Medium,
        fontSize = 11.sp,
        lineHeight = 15.sp
    )
)

@Composable
fun HablamosRoyalTheme(content: @Composable () -> Unit) {
    MaterialTheme(
        colorScheme = HablamosColorScheme,
        typography = HablamosTypography,
        content = content
    )
}
