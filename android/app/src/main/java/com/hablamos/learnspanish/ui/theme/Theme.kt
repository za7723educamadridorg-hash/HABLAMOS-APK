package com.hablamos.learnspanish.ui.theme

import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Typography
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.sp

// Exact Palette matching screenshots & specification
val DarkGreen = Color(0xFF0B2E1F)
val DarkGreenSurface = Color(0xFF123B2A)
val DarkGreenSoft = Color(0xFFE7F0EC)

val GoldPrimary = Color(0xFFD4AF37)
val GoldDark = Color(0xFFC9A227)
val GoldSoft = Color(0xFFFDF3D7)

val CreamBackground = Color(0xFFFFF8E7)
val CreamCard = Color(0xFFFFFFFF)
val CreamBorder = Color(0xFFE7DEC9)
val CreamSurfaceMuted = Color(0xFFF7F1E2)

val RoyalNavy = Color(0xFF0A1F4D)
val RoyalNavySoft = Color(0xFF132D68)

val RubyRed = Color(0xFFB91C1C)
val RubyRedLight = Color(0xFFC62838)
val RubyRedSoft = Color(0xFFFDECEC)

val TextPrimary = Color(0xFF112018)
val TextSecondary = Color(0xFF56635B)

private val HablamosColorScheme = lightColorScheme(
    primary = DarkGreen,
    onPrimary = CreamBackground,
    primaryContainer = DarkGreenSurface,
    onPrimaryContainer = GoldSoft,
    secondary = GoldPrimary,
    onSecondary = DarkGreen,
    secondaryContainer = GoldSoft,
    onSecondaryContainer = DarkGreen,
    tertiary = RoyalNavy,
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
        fontWeight = FontWeight.Bold,
        fontSize = 24.sp,
        lineHeight = 32.sp,
        color = TextPrimary
    ),
    headlineMedium = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.Bold,
        fontSize = 20.sp,
        lineHeight = 27.sp,
        color = TextPrimary
    ),
    titleLarge = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.Bold,
        fontSize = 17.sp,
        lineHeight = 24.sp,
        color = TextPrimary
    ),
    titleMedium = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.SemiBold,
        fontSize = 15.sp,
        lineHeight = 22.sp,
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
        lineHeight = 19.sp,
        color = TextSecondary
    ),
    labelLarge = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.SemiBold,
        fontSize = 13.sp,
        lineHeight = 18.sp
    ),
    labelMedium = TextStyle(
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
