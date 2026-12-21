package com.hablamos.app.ui.theme

import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Typography
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.sp

val RoyalEmerald = Color(0xFF064E3B)
val RoyalEmeraldDeep = Color(0xFF062D24)
val RoyalGold = Color(0xFFD4AF37)
val RoyalGoldSoft = Color(0xFFF3E5B1)
val RoyalIvory = Color(0xFFFAF7F0)
val RoyalSurface = Color(0xFFFFFFFF)
val RoyalInk = Color(0xFF13221D)
val RoyalMuted = Color(0xFF51635C)
val RoyalSuccess = Color(0xFF059669)
val RoyalError = Color(0xFFB91C1C)

private val HablamosColorScheme = lightColorScheme(
    primary = RoyalEmerald,
    onPrimary = Color.White,
    primaryContainer = RoyalEmeraldDeep,
    onPrimaryContainer = RoyalGold,
    secondary = RoyalGold,
    onSecondary = RoyalEmeraldDeep,
    secondaryContainer = RoyalGoldSoft,
    onSecondaryContainer = RoyalEmeraldDeep,
    background = RoyalIvory,
    onBackground = RoyalInk,
    surface = RoyalSurface,
    onSurface = RoyalInk,
    surfaceVariant = Color(0xFFEDE8DC),
    onSurfaceVariant = RoyalMuted,
    error = RoyalError,
    onError = Color.White
)

private val HablamosTypography = Typography(
    headlineSmall = TextStyle(fontSize = 22.sp, fontWeight = FontWeight.Bold, lineHeight = 28.sp),
    titleLarge = TextStyle(fontSize = 19.sp, fontWeight = FontWeight.Bold, lineHeight = 25.sp),
    titleMedium = TextStyle(fontSize = 16.sp, fontWeight = FontWeight.SemiBold, lineHeight = 22.sp),
    bodyLarge = TextStyle(fontSize = 15.sp, fontWeight = FontWeight.Normal, lineHeight = 22.sp),
    bodyMedium = TextStyle(fontSize = 13.5.sp, fontWeight = FontWeight.Normal, lineHeight = 20.sp),
    labelMedium = TextStyle(fontSize = 12.sp, fontWeight = FontWeight.SemiBold, lineHeight = 16.sp)
)

@Composable
fun HablamosTheme(content: @Composable () -> Unit) {
    MaterialTheme(
        colorScheme = HablamosColorScheme,
        typography = HablamosTypography,
        content = content
    )
}
