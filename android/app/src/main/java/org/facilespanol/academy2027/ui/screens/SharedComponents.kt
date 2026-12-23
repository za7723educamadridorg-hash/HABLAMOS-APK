package org.facilespanol.academy2027.ui.screens

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.rounded.ArrowForward
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import org.facilespanol.academy2027.ui.theme.CreamBorder
import org.facilespanol.academy2027.ui.theme.CreamSurfaceMuted
import org.facilespanol.academy2027.ui.theme.DarkGreen
import org.facilespanol.academy2027.ui.theme.GoldDark
import org.facilespanol.academy2027.ui.theme.GoldPrimary
import org.facilespanol.academy2027.ui.theme.GoldSoft
import org.facilespanol.academy2027.ui.theme.RoyalNavy
import org.facilespanol.academy2027.ui.theme.RubyRed

@Composable
fun CefrBadge(level: String, modifier: Modifier = Modifier) {
    val bg = when (level) {
        "A1" -> Color(0xFFE7F5EE)
        "A2" -> Color(0xFFFEF4DC)
        "B1" -> Color(0xFFE7EEF9)
        "B2" -> Color(0xFFEDE8FA)
        "C1" -> Color(0xFFFDECEC)
        "C2" -> Color(0xFFFAF0D1)
        else -> CreamSurfaceMuted
    }
    val fg = when (level) {
        "A1" -> DarkGreen
        "A2" -> GoldDark
        "B1" -> RoyalNavy
        "B2" -> Color(0xFF4C1D95)
        "C1" -> RubyRed
        "C2" -> Color(0xFF7A5600)
        else -> DarkGreen
    }
    Box(
        modifier = modifier
            .background(bg, RoundedCornerShape(8.dp))
            .padding(horizontal = 8.dp, vertical = 3.dp)
    ) {
        Text(
            text = level,
            style = MaterialTheme.typography.labelMedium,
            color = fg,
            fontWeight = FontWeight.Bold
        )
    }
}

@Composable
fun BackToHomeButton(onClick: () -> Unit, label: String = "الرئيسية") {
    Surface(
        shape = RoundedCornerShape(14.dp),
        color = CreamSurfaceMuted,
        border = BorderStroke(1.dp, CreamBorder),
        modifier = Modifier.clickable(onClick = onClick)
    ) {
        Row(
            modifier = Modifier.padding(horizontal = 12.dp, vertical = 8.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.Center
        ) {
            Icon(
                imageVector = Icons.AutoMirrored.Rounded.ArrowForward,
                contentDescription = label,
                tint = DarkGreen,
                modifier = Modifier.size(16.dp)
            )
            Spacer(Modifier.width(4.dp))
            Text(
                text = label,
                style = MaterialTheme.typography.labelLarge,
                color = DarkGreen
            )
        }
    }
}

@Composable
fun FilterLevelChip(
    label: String,
    selected: Boolean,
    useGoldActive: Boolean = true,
    onClick: () -> Unit
) {
    val container = if (selected) {
        if (useGoldActive) GoldPrimary else DarkGreen
    } else {
        Color.White
    }
    val content = if (selected) {
        if (useGoldActive) DarkGreen else Color.White
    } else {
        DarkGreen
    }
    val border = if (selected) {
        if (useGoldActive) GoldDark else DarkGreen
    } else {
        CreamBorder
    }
    Surface(
        shape = RoundedCornerShape(14.dp),
        color = container,
        border = BorderStroke(1.dp, border),
        modifier = Modifier.clickable(onClick = onClick)
    ) {
        Text(
            text = label,
            style = MaterialTheme.typography.labelLarge,
            color = content,
            fontWeight = if (selected) FontWeight.Bold else FontWeight.Medium,
            modifier = Modifier.padding(horizontal = 14.dp, vertical = 9.dp)
        )
    }
}

@Composable
fun FilterCategoryChip(
    label: String,
    selected: Boolean,
    activeColor: Color = DarkGreen,
    onClick: () -> Unit
) {
    Surface(
        shape = RoundedCornerShape(14.dp),
        color = if (selected) activeColor else Color.White,
        border = BorderStroke(1.dp, if (selected) activeColor else CreamBorder),
        modifier = Modifier.clickable(onClick = onClick)
    ) {
        Text(
            text = label,
            style = MaterialTheme.typography.labelLarge,
            color = if (selected) Color.White else DarkGreen,
            fontWeight = if (selected) FontWeight.Bold else FontWeight.Medium,
            modifier = Modifier.padding(horizontal = 14.dp, vertical = 9.dp)
        )
    }
}

@Composable
fun GoldAccentLine() {
    Box(
        modifier = Modifier
            .width(42.dp)
            .background(GoldPrimary, RoundedCornerShape(4.dp))
            .padding(vertical = 2.dp)
    )
}
