package com.hablamos.learnspanish.ui.screens

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.CheckCircle
import androidx.compose.material.icons.rounded.WorkspacePremium
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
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
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import com.hablamos.learnspanish.ui.theme.AppStrings
import com.hablamos.learnspanish.ui.theme.CreamBackground
import com.hablamos.learnspanish.ui.theme.CreamBorder
import com.hablamos.learnspanish.ui.theme.DarkGreen
import com.hablamos.learnspanish.ui.theme.DarkGreenLight
import com.hablamos.learnspanish.ui.theme.DarkGreenMid
import com.hablamos.learnspanish.ui.theme.EmeraldGradientBrush
import com.hablamos.learnspanish.ui.theme.GoldBright
import com.hablamos.learnspanish.ui.theme.GoldDark
import com.hablamos.learnspanish.ui.theme.GoldGradientBrush
import com.hablamos.learnspanish.ui.theme.GoldPrimary
import com.hablamos.learnspanish.ui.theme.GoldSoft
import com.hablamos.learnspanish.ui.theme.TextSecondary

private data class StorePackage(
    val id: String,
    val titleAr: String,
    val titleEs: String,
    val titleEn: String,
    val priceLabel: String,
    val isFree: Boolean,
    val isBestSeller: Boolean,
    val levelRange: String,
    val featuresAr: List<String>,
    val featuresEs: List<String>,
    val featuresEn: List<String>
) {
    fun title(lang: String) = when (lang) {
        "es" -> titleEs
        "en" -> titleEn
        else -> titleAr
    }
    fun features(lang: String) = when (lang) {
        "es" -> featuresEs
        "en" -> featuresEn
        else -> featuresAr
    }
}

private val storePackages = listOf(
    StorePackage(
        id = "pkg_starter",
        titleAr = "باقة البداية",
        titleEs = "Plan Inicial",
        titleEn = "Starter Plan",
        priceLabel = "€0",
        isFree = true,
        isBestSeller = false,
        levelRange = "A1",
        featuresAr = listOf(
            "300 مفردة أساسية مع النطق الصوتي",
            "30 درساً تأسيسياً للمبتدئين",
            "تمارين يومية تفاعلية دون إنترنت"
        ),
        featuresEs = listOf(
            "300 palabras básicas con audio",
            "30 lecciones fundamentales A1",
            "Ejercicios diarios sin conexión"
        ),
        featuresEn = listOf(
            "300 core words with audio",
            "30 foundational A1 lessons",
            "Daily offline practice exercises"
        )
    ),
    StorePackage(
        id = "pkg_mastery",
        titleAr = "باقة الإتقان الشاملة",
        titleEs = "Paquete Maestría Total",
        titleEn = "Total Mastery Bundle",
        priceLabel = "€19.99",
        isFree = false,
        isBestSeller = true,
        levelRange = "A1 - B2",
        featuresAr = listOf(
            "جميع المفردات الـ 900 بدون تكرار",
            "1000 جملة وتمرين + 2000 قاعدة",
            "120 درساً كاملاً مع اختبارات ذكية",
            "أولوية في تحديثات المحتوى"
        ),
        featuresEs = listOf(
            "Las 900 palabras únicas sin duplicados",
            "1000 frases y ejercicios + 2000 reglas",
            "120 lecciones completas con tests",
            "Acceso prioritario a nuevos módulos"
        ),
        featuresEn = listOf(
            "All 900 unique vocabulary items",
            "1,000 sentences & quizzes + 2,000 rules",
            "120 full lessons with smart quizzes",
            "Priority access to future content"
        )
    ),
    StorePackage(
        id = "pkg_conversation",
        titleAr = "باقة المحادثة والشارع",
        titleEs = "Pack Conversación Real",
        titleEn = "Real Conversation Pack",
        priceLabel = "€9.99",
        isFree = false,
        isBestSeller = false,
        levelRange = "A2 - B1",
        featuresAr = listOf(
            "حوارات المطعم والسفر والعمل",
            "تعابير الحياة اليومية في إسبانيا",
            "تدريبات نطق متعددة السرعات"
        ),
        featuresEs = listOf(
            "Diálogos de restaurante, viajes y trabajo",
            "Expresiones reales de la vida diaria",
            "Práctica de pronunciación a varias velocidades"
        ),
        featuresEn = listOf(
            "Restaurant, travel & work dialogues",
            "Authentic everyday Spanish idioms",
            "Multi-speed pronunciation drills"
        )
    ),
    StorePackage(
        id = "pkg_academic",
        titleAr = "باقة القواعد المتقدمة",
        titleEs = "Pack Gramática Avanzada",
        titleEn = "Advanced Grammar Pack",
        priceLabel = "€14.99",
        isFree = false,
        isBestSeller = false,
        levelRange = "B1 - B2",
        featuresAr = listOf(
            "إتقان Subjuntivo والأزمنة المركبة",
            "أمثلة أكاديمية ومهنية موثقة",
            "800 قاعدة مخصصة للمستويين B1 و B2"
        ),
        featuresEs = listOf(
            "Dominio del subjuntivo y tiempos compuestos",
            "Ejemplos académicos y profesionales",
            "800 reglas enfocadas en B1 y B2"
        ),
        featuresEn = listOf(
            "Master subjunctive & compound tenses",
            "Academic and professional examples",
            "800 focused B1–B2 grammar entries"
        )
    )
)

@Composable
fun PackagesStoreScreen(
    strings: AppStrings,
    onStartFree: () -> Unit
) {
    var selectedPkg by remember { mutableStateOf<StorePackage?>(null) }

    LazyColumn(
        modifier = Modifier
            .fillMaxSize()
            .background(CreamBackground),
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(16.dp)
    ) {
        // Premium Gradient Header
        item {
            Card(
                shape = RoundedCornerShape(24.dp),
                colors = CardDefaults.cardColors(containerColor = DarkGreen),
                elevation = CardDefaults.cardElevation(defaultElevation = 8.dp),
                modifier = Modifier.fillMaxWidth()
            ) {
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .background(Brush.verticalGradient(listOf(DarkGreen, DarkGreenMid, DarkGreenLight)))
                        .padding(20.dp)
                ) {
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        Box(
                            modifier = Modifier
                                .size(46.dp)
                                .background(GoldPrimary.copy(alpha = 0.22f), RoundedCornerShape(14.dp)),
                            contentAlignment = Alignment.Center
                        ) {
                            Icon(
                                imageVector = Icons.Rounded.WorkspacePremium,
                                contentDescription = null,
                                tint = GoldBright,
                                modifier = Modifier.size(26.dp)
                            )
                        }
                        Spacer(Modifier.width(12.dp))
                        Column {
                            Text(
                                text = strings.packagesTitle,
                                style = MaterialTheme.typography.headlineMedium,
                                color = Color.White,
                                fontWeight = FontWeight.ExtraBold
                            )
                            Text(
                                text = strings.packagesSubtitle,
                                style = MaterialTheme.typography.bodyMedium,
                                color = GoldBright
                            )
                        }
                    }
                }
            }
        }

        items(storePackages, key = { it.id }) { pkg ->
            Card(
                shape = RoundedCornerShape(24.dp),
                colors = CardDefaults.cardColors(containerColor = Color.White),
                border = if (pkg.isBestSeller) BorderStroke(2.dp, GoldPrimary) else BorderStroke(1.dp, CreamBorder),
                elevation = CardDefaults.cardElevation(defaultElevation = 8.dp),
                modifier = Modifier.fillMaxWidth()
            ) {
                Column(modifier = Modifier.padding(18.dp)) {
                    if (pkg.isBestSeller) {
                        Box(
                            modifier = Modifier
                                .clip(RoundedCornerShape(12.dp))
                                .background(GoldGradientBrush)
                                .padding(horizontal = 12.dp, vertical = 5.dp)
                        ) {
                            Text(
                                text = "★ ${strings.bestSellerRibbon}",
                                color = DarkGreen,
                                style = MaterialTheme.typography.labelLarge,
                                fontWeight = FontWeight.ExtraBold
                            )
                        }
                        Spacer(Modifier.height(10.dp))
                    }

                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Column(modifier = Modifier.weight(1f)) {
                            Text(
                                text = pkg.title(strings.langCode),
                                style = MaterialTheme.typography.titleLarge,
                                color = DarkGreen,
                                fontWeight = FontWeight.ExtraBold
                            )
                            Spacer(Modifier.height(4.dp))
                            CefrBadge(level = pkg.levelRange)
                        }
                        Spacer(Modifier.width(12.dp))
                        Surface(
                            shape = RoundedCornerShape(14.dp),
                            color = if (pkg.isFree) GoldSoft else DarkGreen
                        ) {
                            Text(
                                text = pkg.priceLabel,
                                style = MaterialTheme.typography.headlineMedium,
                                color = if (pkg.isFree) DarkGreen else GoldBright,
                                fontWeight = FontWeight.ExtraBold,
                                modifier = Modifier.padding(horizontal = 14.dp, vertical = 8.dp)
                            )
                        }
                    }

                    Spacer(Modifier.height(14.dp))

                    Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                        pkg.features(strings.langCode).forEach { feat ->
                            Row(
                                verticalAlignment = Alignment.CenterVertically,
                                horizontalArrangement = Arrangement.spacedBy(8.dp)
                            ) {
                                Icon(
                                    imageVector = Icons.Rounded.CheckCircle,
                                    contentDescription = null,
                                    tint = DarkGreenMid,
                                    modifier = Modifier.size(18.dp)
                                )
                                Text(
                                    text = feat,
                                    style = MaterialTheme.typography.bodyMedium,
                                    color = DarkGreen
                                )
                            }
                        }
                    }

                    Spacer(Modifier.height(16.dp))

                    Box(
                        modifier = Modifier
                            .fillMaxWidth()
                            .clip(RoundedCornerShape(16.dp))
                            .background(EmeraldGradientBrush)
                            .clickable {
                                if (pkg.isFree) onStartFree() else selectedPkg = pkg
                            }
                            .padding(vertical = 13.dp),
                        contentAlignment = Alignment.Center
                    ) {
                        Text(
                            text = if (pkg.isFree) strings.startFreeBtn else "${strings.buyBtn} · ${pkg.priceLabel}",
                            color = GoldBright,
                            style = MaterialTheme.typography.titleSmall,
                            fontWeight = FontWeight.ExtraBold
                        )
                    }
                }
            }
        }

        item { Spacer(Modifier.height(8.dp)) }
    }

    val dialogPkg = selectedPkg
    if (dialogPkg != null) {
        AlertDialog(
            onDismissRequest = { selectedPkg = null },
            containerColor = Color.White,
            title = {
                Text(
                    text = strings.purchaseDialogTitle,
                    color = DarkGreen,
                    fontWeight = FontWeight.ExtraBold
                )
            },
            text = {
                Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                    Text(
                        text = "${dialogPkg.title(strings.langCode)} — ${dialogPkg.priceLabel}",
                        style = MaterialTheme.typography.titleMedium,
                        color = DarkGreen,
                        fontWeight = FontWeight.Bold
                    )
                    Text(
                        text = strings.purchaseDialogNote,
                        style = MaterialTheme.typography.bodyMedium,
                        color = TextSecondary
                    )
                }
            },
            confirmButton = {
                TextButton(onClick = { selectedPkg = null }) {
                    Text(strings.confirmLabel, color = DarkGreen, fontWeight = FontWeight.Bold)
                }
            },
            dismissButton = {
                TextButton(onClick = { selectedPkg = null }) {
                    Text(strings.cancelLabel, color = TextSecondary)
                }
            }
        )
    }
}
