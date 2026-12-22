package com.hablamos.learnspanish.ui.theme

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

// Premium Hablamos Español 2027 Palette
val DarkGreen = Color(0xFF0B3D2E)
val DarkGreenMid = Color(0xFF0F5C3F)
val DarkGreenLight = Color(0xFF146B4A)
val DarkGreenSurface = Color(0xFF0F5C3F)
val DarkGreenSoft = Color(0xFFE6F0EB)

val GoldPrimary = Color(0xFFC9A227)
val GoldBright = Color(0xFFE6C55A)
val GoldDark = Color(0xFF9E7B12)
val GoldSoft = Color(0xFFFBF3D5)

val CreamBackground = Color(0xFFF6F8F6)
val CreamCard = Color(0xFFFFFFFF)
val CreamBorder = Color(0xFFDFE6E1)
val CreamSurfaceMuted = Color(0xFFEEF2EF)

val RoyalNavy = Color(0xFF0B3D2E)
val RoyalNavySoft = Color(0xFF146B4A)

val RubyRed = Color(0xFFB91C1C)
val RubyRedLight = Color(0xFFC62838)
val RubyRedSoft = Color(0xFFFDECEC)

val TextPrimary = Color(0xFF10231B)
val TextSecondary = Color(0xFF52635B)

val EmeraldGradientBrush = Brush.horizontalGradient(
    listOf(DarkGreen, DarkGreenMid, DarkGreenLight)
)

val GoldGradientBrush = Brush.horizontalGradient(
    listOf(GoldPrimary, GoldBright)
)

private val HablamosColorScheme = lightColorScheme(
    primary = DarkGreen,
    onPrimary = Color.White,
    primaryContainer = DarkGreenMid,
    onPrimaryContainer = GoldBright,
    secondary = GoldPrimary,
    onSecondary = DarkGreen,
    secondaryContainer = GoldSoft,
    onSecondaryContainer = DarkGreen,
    tertiary = DarkGreenLight,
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
