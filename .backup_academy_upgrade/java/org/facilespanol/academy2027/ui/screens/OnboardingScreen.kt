package org.facilespanol.academy2027.ui.screens

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.OutlinedTextFieldDefaults
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import org.facilespanol.academy2027.R
import org.facilespanol.academy2027.ui.theme.AppStrings
import org.facilespanol.academy2027.ui.theme.CreamBackground
import org.facilespanol.academy2027.ui.theme.CreamBorder
import org.facilespanol.academy2027.ui.theme.DarkGreen
import org.facilespanol.academy2027.ui.theme.DarkGreenLight
import org.facilespanol.academy2027.ui.theme.DarkGreenMid
import org.facilespanol.academy2027.ui.theme.GoldBright
import org.facilespanol.academy2027.ui.theme.GoldPrimary
import org.facilespanol.academy2027.ui.theme.TextSecondary
import org.facilespanol.academy2027.ui.theme.stringsFor

@Composable
fun OnboardingScreen(
    initialLanguage: String,
    onComplete: (name: String, language: String, level: String) -> Unit
) {
    var name by remember { mutableStateOf("") }
    var selectedLang by remember { mutableStateOf(initialLanguage) }
    var selectedLevel by remember { mutableStateOf("A1") }
    val strings: AppStrings = remember(selectedLang) { stringsFor(selectedLang) }

    Box(
        modifier = Modifier
            .fillMaxSize()
            .background(
                Brush.verticalGradient(listOf(DarkGreen, DarkGreenMid, DarkGreenLight))
            )
    ) {
        Column(
            modifier = Modifier
                .fillMaxSize()
                .verticalScroll(rememberScrollState())
                .padding(horizontal = 20.dp, vertical = 32.dp),
            horizontalAlignment = Alignment.CenterHorizontally,
            verticalArrangement = Arrangement.Center
        ) {
            Image(
                painter = painterResource(id = R.drawable.academy_emblem),
                contentDescription = "Hablamos Fácil",
                contentScale = ContentScale.Crop,
                modifier = Modifier
                    .size(86.dp)
                    .clip(CircleShape)
                    .border(2.5.dp, GoldBright, CircleShape)
            )
            Spacer(Modifier.height(16.dp))
            Text(
                text = strings.onboardingWelcome,
                style = MaterialTheme.typography.headlineMedium,
                color = GoldBright,
                fontWeight = FontWeight.ExtraBold,
                textAlign = TextAlign.Center
            )
            Spacer(Modifier.height(6.dp))
            Text(
                text = strings.onboardingSubtitle,
                style = MaterialTheme.typography.bodyLarge,
                color = Color.White.copy(alpha = 0.88f),
                textAlign = TextAlign.Center
            )
            Spacer(Modifier.height(24.dp))

            Card(
                shape = RoundedCornerShape(24.dp),
                colors = CardDefaults.cardColors(containerColor = CreamBackground),
                elevation = CardDefaults.cardElevation(defaultElevation = 8.dp),
                modifier = Modifier.fillMaxWidth()
            ) {
                Column(
                    modifier = Modifier.padding(18.dp),
                    verticalArrangement = Arrangement.spacedBy(16.dp)
                ) {
                    // Language selector
                    Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                        Text(
                            text = strings.onboardingLangLabel,
                            style = MaterialTheme.typography.titleMedium,
                            color = DarkGreen,
                            fontWeight = FontWeight.Bold
                        )
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.spacedBy(8.dp)
                        ) {
                            listOf("ar" to "العربية", "es" to "Español", "en" to "English").forEach { (code, label) ->
                                val active = selectedLang == code
                                Surface(
                                    shape = RoundedCornerShape(14.dp),
                                    color = if (active) DarkGreen else Color.White,
                                    border = BorderStroke(1.5.dp, if (active) GoldPrimary else CreamBorder),
                                    modifier = Modifier
                                        .weight(1f)
                                        .clickable { selectedLang = code }
                                ) {
                                    Text(
                                        text = label,
                                        color = if (active) GoldBright else DarkGreen,
                                        fontWeight = FontWeight.Bold,
                                        textAlign = TextAlign.Center,
                                        maxLines = 1,
                                        modifier = Modifier.padding(vertical = 12.dp, horizontal = 6.dp)
                                    )
                                }
                            }
                        }
                    }

                    // Name input
                    Column(verticalArrangement = Arrangement.spacedBy(6.dp)) {
                        Text(
                            text = strings.onboardingNameLabel,
                            style = MaterialTheme.typography.titleMedium,
                            color = DarkGreen,
                            fontWeight = FontWeight.Bold
                        )
                        OutlinedTextField(
                            value = name,
                            onValueChange = { name = it },
                            placeholder = { Text(strings.onboardingNameHint, color = TextSecondary) },
                            singleLine = true,
                            shape = RoundedCornerShape(16.dp),
                            colors = OutlinedTextFieldDefaults.colors(
                                focusedContainerColor = Color.White,
                                unfocusedContainerColor = Color.White,
                                focusedBorderColor = DarkGreen,
                                unfocusedBorderColor = CreamBorder
                            ),
                            modifier = Modifier.fillMaxWidth()
                        )
                    }

                    // Level selector
                    Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                        Text(
                            text = strings.onboardingLevelLabel,
                            style = MaterialTheme.typography.titleMedium,
                            color = DarkGreen,
                            fontWeight = FontWeight.Bold
                        )
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.spacedBy(8.dp)
                        ) {
                            listOf(
                                "A1" to strings.onboardingLevelA1,
                                "A2" to strings.onboardingLevelA2,
                                "B1" to strings.onboardingLevelB1,
                                "B2" to strings.onboardingLevelB2
                            ).forEach { (lvl, subLabel) ->
                                val active = selectedLevel == lvl
                                Surface(
                                    shape = RoundedCornerShape(14.dp),
                                    color = if (active) GoldPrimary else Color.White,
                                    border = BorderStroke(1.5.dp, if (active) GoldPrimary else CreamBorder),
                                    modifier = Modifier
                                        .weight(1f)
                                        .clickable { selectedLevel = lvl }
                                ) {
                                    Column(
                                        horizontalAlignment = Alignment.CenterHorizontally,
                                        verticalArrangement = Arrangement.spacedBy(2.dp),
                                        modifier = Modifier.padding(vertical = 10.dp, horizontal = 4.dp)
                                    ) {
                                        Text(
                                            text = lvl,
                                            color = DarkGreen,
                                            fontWeight = FontWeight.ExtraBold,
                                            fontSize = 15.sp,
                                            textAlign = TextAlign.Center
                                        )
                                        Text(
                                            text = subLabel,
                                            color = DarkGreen,
                                            fontSize = 11.sp,
                                            fontWeight = FontWeight.Medium,
                                            textAlign = TextAlign.Center,
                                            maxLines = 1
                                        )
                                    }
                                }
                            }
                        }
                    }

                    // Gradient CTA Button
                    Box(
                        modifier = Modifier
                            .fillMaxWidth()
                            .clip(RoundedCornerShape(16.dp))
                            .background(Brush.horizontalGradient(listOf(DarkGreen, DarkGreenMid, DarkGreenLight)))
                            .clickable { onComplete(name.trim(), selectedLang, selectedLevel) }
                            .padding(vertical = 14.dp),
                        contentAlignment = Alignment.Center
                    ) {
                        Text(
                            text = strings.onboardingStartBtn,
                            color = GoldBright,
                            style = MaterialTheme.typography.titleMedium,
                            fontWeight = FontWeight.ExtraBold
                        )
                    }
                }
            }

            Spacer(Modifier.height(16.dp))
            Text(
                text = strings.onboardingTerms,
                style = MaterialTheme.typography.bodySmall,
                color = Color.White.copy(alpha = 0.8f),
                textAlign = TextAlign.Center,
                modifier = Modifier.padding(horizontal = 12.dp)
            )
        }
    }
}
