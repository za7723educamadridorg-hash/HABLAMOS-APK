package org.facilespanol.academy2027.ui.screens

import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.core.FastOutSlowInEasing
import androidx.compose.animation.core.LinearEasing
import androidx.compose.animation.core.RepeatMode
import androidx.compose.animation.core.animateFloat
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.infiniteRepeatable
import androidx.compose.animation.core.rememberInfiniteTransition
import androidx.compose.animation.core.tween
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.gestures.detectTransformGestures
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.offset
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.rounded.ArrowBack
import androidx.compose.material.icons.rounded.AutoAwesome
import androidx.compose.material.icons.rounded.CheckCircle
import androidx.compose.material.icons.rounded.Lock
import androidx.compose.material.icons.rounded.Map
import androidx.compose.material.icons.rounded.PlayArrow
import androidx.compose.material.icons.rounded.ZoomIn
import androidx.compose.material.icons.rounded.ZoomOut
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableFloatStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.StrokeJoin
import androidx.compose.ui.graphics.drawscope.DrawScope
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.IntOffset
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import kotlinx.coroutines.delay
import org.facilespanol.academy2027.data.AcademyStation
import org.facilespanol.academy2027.data.AcademyWorldConfig
import org.facilespanol.academy2027.data.BuildingType
import org.facilespanol.academy2027.data.CefrWorldStage
import org.facilespanol.academy2027.ui.theme.GoldBright
import org.facilespanol.academy2027.ui.theme.GoldDark
import org.facilespanol.academy2027.ui.theme.GoldPrimary
import org.facilespanol.academy2027.ui.theme.NavyDeep
import org.facilespanol.academy2027.ui.theme.NavyLight
import org.facilespanol.academy2027.ui.theme.NavyMid
import org.facilespanol.academy2027.ui.theme.TextSecondary
import org.facilespanol.academy2027.ui.theme.TurquoiseAccent
import kotlin.math.PI
import kotlin.math.roundToInt
import kotlin.math.sin

/**
 * Interactive 3D-style Academy World Map — 100% Native Jetpack Compose Canvas.
 * Features:
 *  - 6 distinct CEFR environments (A1–C2) + post-C2 Mastery Plaza (MASTER)
 *  - 8 distinct isometric 3D-style educational buildings
 *  - Original full-body Navy & Gold mascot standing strictly at saved learner progress
 *  - Smooth zoom & pan gestures
 *  - Locked building inspection dialog with real unlocking requirements
 *  - Animated Golden Gate opening (2.5s, skippable) when a stage exam is passed (70%+)
 */
@Composable
fun AcademyMapScreen(
    completedStations: Set<String>,
    passedGateExams: Set<String>,
    mascotStageCode: String,
    mascotStationIndex: Int,
    pendingGateUnlockStage: String?,
    onClearGateAnimation: () -> Unit,
    onOpenBuilding: (stageCode: String, station: AcademyStation) -> Unit,
    onOpenRoadmap: () -> Unit,
    onBack: () -> Unit
) {
    val stages = AcademyWorldConfig.stages
    var selectedStageCode by remember(mascotStageCode) { mutableStateOf(mascotStageCode) }
    val currentStage = stages.firstOrNull { it.code == selectedStageCode } ?: stages.first()
    val stageUnlocked = AcademyWorldConfig.isStageUnlocked(currentStage.code, passedGateExams)
    val gateAlreadyOpened = currentStage.code in passedGateExams

    var lockedInspectInfo by remember { mutableStateOf<Pair<String, String>?>(null) }
    var scale by remember(selectedStageCode) { mutableFloatStateOf(1f) }
    var offsetX by remember(selectedStageCode) { mutableFloatStateOf(0f) }
    var offsetY by remember(selectedStageCode) { mutableFloatStateOf(0f) }

    // Gate opening animation state (~2.5s)
    var showGateAnimFor by remember { mutableStateOf<CefrWorldStage?>(null) }
    var gateProgress by remember { mutableFloatStateOf(0f) }
    val animGateOpen by animateFloatAsState(
        targetValue = gateProgress,
        animationSpec = tween(durationMillis = 2500, easing = FastOutSlowInEasing),
        label = "golden_gate_open"
    )

    LaunchedEffect(pendingGateUnlockStage) {
        if (!pendingGateUnlockStage.isNullOrBlank()) {
            val st = stages.firstOrNull { it.code == pendingGateUnlockStage }
            if (st != null) {
                selectedStageCode = st.code
                showGateAnimFor = st
                gateProgress = 0f
                delay(120)
                gateProgress = 1f
                delay(2700)
                showGateAnimFor = null
                onClearGateAnimation()
            } else {
                onClearGateAnimation()
            }
        }
    }

    val infiniteTransition = rememberInfiniteTransition(label = "mascot_idle")
    val walkPhase by infiniteTransition.animateFloat(
        initialValue = 0f,
        targetValue = (2 * PI).toFloat(),
        animationSpec = infiniteRepeatable(tween(1500, easing = LinearEasing), RepeatMode.Restart),
        label = "walk_phase"
    )
    val starPulse by infiniteTransition.animateFloat(
        initialValue = 0.65f,
        targetValue = 1f,
        animationSpec = infiniteRepeatable(tween(1800), RepeatMode.Reverse),
        label = "star_pulse"
    )

    val mascotStation = currentStage.stations.getOrElse(mascotStationIndex.coerceIn(0, 7)) { currentStage.stations.first() }
    val animatedMascotX by animateFloatAsState(
        targetValue = if (currentStage.code == mascotStageCode) mascotStation.normX else currentStage.stations.first().normX,
        animationSpec = tween(850, easing = FastOutSlowInEasing),
        label = "mascot_x"
    )
    val animatedMascotY by animateFloatAsState(
        targetValue = if (currentStage.code == mascotStageCode) mascotStation.normY else currentStage.stations.first().normY,
        animationSpec = tween(850, easing = FastOutSlowInEasing),
        label = "mascot_y"
    )

    Box(
        modifier = Modifier
            .fillMaxSize()
            .background(Brush.verticalGradient(listOf(currentStage.skyTop, currentStage.skyBottom)))
    ) {
        Column(modifier = Modifier.fillMaxSize()) {
            // Top bar inside Academy Map
            Surface(
                color = NavyDeep.copy(alpha = 0.92f),
                shadowElevation = 4.dp,
                modifier = Modifier.fillMaxWidth()
            ) {
                Column(
                    modifier = Modifier.padding(horizontal = 12.dp, vertical = 10.dp),
                    verticalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.SpaceBetween
                    ) {
                        Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                            IconButton(onClick = onBack, modifier = Modifier.size(36.dp)) {
                                Icon(Icons.AutoMirrored.Rounded.ArrowBack, contentDescription = "Back", tint = GoldBright)
                            }
                            Column {
                                Text(
                                    text = currentStage.titleAr,
                                    color = GoldBright,
                                    fontWeight = FontWeight.ExtraBold,
                                    fontSize = 15.sp,
                                    maxLines = 1
                                )
                                Text(
                                    text = currentStage.environmentAr,
                                    color = Color.White.copy(alpha = 0.8f),
                                    fontSize = 11.sp,
                                    maxLines = 1,
                                    overflow = TextOverflow.Ellipsis
                                )
                            }
                        }
                        Surface(
                            shape = RoundedCornerShape(10.dp),
                            color = GoldPrimary.copy(alpha = 0.2f),
                            border = BorderStroke(1.dp, GoldBright),
                            modifier = Modifier.clickable(onClick = onOpenRoadmap)
                        ) {
                            Row(
                                modifier = Modifier.padding(horizontal = 9.dp, vertical = 5.dp),
                                verticalAlignment = Alignment.CenterVertically,
                                horizontalArrangement = Arrangement.spacedBy(4.dp)
                            ) {
                                Icon(Icons.Rounded.Map, contentDescription = null, tint = GoldBright, modifier = Modifier.size(14.dp))
                                Text("الخريطة الكاملة", color = GoldBright, fontSize = 11.sp, fontWeight = FontWeight.Bold)
                            }
                        }
                    }

                    // CEFR Stage Selector (explore all 6 levels + Mastery Plaza!)
                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .horizontalScroll(rememberScrollState()),
                        horizontalArrangement = Arrangement.spacedBy(6.dp)
                    ) {
                        stages.forEach { st ->
                            val isSelected = st.code == currentStage.code
                            val unlocked = AcademyWorldConfig.isStageUnlocked(st.code, passedGateExams)
                            Surface(
                                shape = RoundedCornerShape(12.dp),
                                color = when {
                                    isSelected -> GoldPrimary
                                    unlocked -> NavyLight
                                    else -> NavyDeep.copy(alpha = 0.7f)
                                },
                                border = BorderStroke(1.dp, if (isSelected) GoldBright else Color.White.copy(alpha = 0.25f)),
                                modifier = Modifier.clickable { selectedStageCode = st.code }
                            ) {
                                Row(
                                    modifier = Modifier.padding(horizontal = 10.dp, vertical = 5.dp),
                                    verticalAlignment = Alignment.CenterVertically,
                                    horizontalArrangement = Arrangement.spacedBy(4.dp)
                                ) {
                                    if (!unlocked) {
                                        Icon(Icons.Rounded.Lock, contentDescription = null, tint = Color.White.copy(alpha = 0.65f), modifier = Modifier.size(12.dp))
                                    } else if (st.code in passedGateExams) {
                                        Icon(Icons.Rounded.CheckCircle, contentDescription = null, tint = if (isSelected) NavyDeep else GoldBright, modifier = Modifier.size(12.dp))
                                    }
                                    Text(
                                        text = if (st.isMasteryPlaza) "إتقان+" else st.code,
                                        color = if (isSelected) NavyDeep else Color.White,
                                        fontWeight = FontWeight.ExtraBold,
                                        fontSize = 12.sp
                                    )
                                }
                            }
                        }
                    }
                }
            }

            // Zoomable & Pannable 3D Valley Canvas
            Box(
                modifier = Modifier
                    .weight(1f)
                    .fillMaxWidth()
                    .pointerInput(selectedStageCode) {
                        detectTransformGestures { _, pan, zoom, _ ->
                            val nextScale = (scale * zoom).coerceIn(0.95f, 2.2f)
                            scale = nextScale
                            val maxPan = (nextScale - 1f) * 320f + 60f
                            offsetX = (offsetX + pan.x).coerceIn(-maxPan, maxPan)
                            offsetY = (offsetY + pan.y).coerceIn(-maxPan, maxPan)
                        }
                    }
            ) {
                BoxWithConstraints(
                    modifier = Modifier
                        .fillMaxSize()
                        .graphicsLayer {
                            scaleX = scale
                            scaleY = scale
                            translationX = offsetX
                            translationY = offsetY
                        }
                ) {
                    val density = LocalDensity.current
                    val widthPx = with(density) { maxWidth.toPx() }
                    val heightPx = with(density) { maxHeight.toPx() }

                    // 1. 3D Environment: Sky, distant hills, terrain, shadows, trees, winding path & Golden Gate
                    Canvas(modifier = Modifier.fillMaxSize()) {
                        drawAcademyWorldBackground(
                            stage = currentStage,
                            gateOpenFraction = if (gateAlreadyOpened) 1f else 0f,
                            starAlpha = starPulse
                        )
                    }

                    // 2. Interactive 3D Educational Buildings on the path
                    currentStage.stations.forEach { station ->
                        val isStationCompleted = station.id in completedStations
                        // First 7 stations within an unlocked stage are accessible in order; exam center requires >= 3 stations done or inspection allowed
                        val completedCountInStage = currentStage.stations.count { it.id in completedStations && it.indexInStage < 7 }
                        val stationUnlocked = stageUnlocked && (
                            station.indexInStage == 0 ||
                                station.indexInStage < 7 ||
                                completedCountInStage >= 3 ||
                                currentStage.isMasteryPlaza
                            )
                        val isExamGate = station.building == BuildingType.EXAM_CENTER

                        val cx = (station.normX * widthPx).roundToInt()
                        val cy = (station.normY * heightPx).roundToInt()
                        val nodeW = if (isExamGate) 118.dp else 94.dp
                        val nodeH = if (isExamGate) 92.dp else 80.dp
                        val halfW = with(density) { (nodeW / 2).toPx() }.roundToInt()
                        val halfH = with(density) { (nodeH / 2).toPx() }.roundToInt()

                        Column(
                            horizontalAlignment = Alignment.CenterHorizontally,
                            modifier = Modifier
                                .offset { IntOffset(cx - halfW, cy - halfH) }
                                .width(nodeW)
                                .clickable {
                                    if (!stageUnlocked) {
                                        val prev = stages.getOrNull(AcademyWorldConfig.stageIndex(currentStage.code) - 1)?.code ?: "A1"
                                        lockedInspectInfo = station.labelAr to "هذه المنطقة مغلقة حالياً.\nلفتح ${currentStage.titleAr}، أكمل محطات المستوى $prev واجتز امتحان البوابة الذهبية بنسبة 70% فأكثر."
                                    } else if (!stationUnlocked) {
                                        lockedInspectInfo = station.labelAr to "بوابة الامتحان مغلقة مؤقتاً.\nأكمل 3 محطات تعليمية على الأقل في ${currentStage.code} (أتممت الآن $completedCountInStage من 3) قبل دخول امتحان البوابة الذهبية."
                                    } else {
                                        onOpenBuilding(currentStage.code, station)
                                    }
                                }
                        ) {
                            Box(
                                contentAlignment = Alignment.Center,
                                modifier = Modifier.size(width = nodeW, height = 56.dp)
                            ) {
                                Canvas(modifier = Modifier.fillMaxSize()) {
                                    drawIsometricBuilding(
                                        type = station.building,
                                        accent = currentStage.accentColor,
                                        unlocked = stationUnlocked,
                                        completed = isStationCompleted
                                    )
                                }
                                if (!stationUnlocked) {
                                    Surface(
                                        shape = CircleShape,
                                        color = NavyDeep.copy(alpha = 0.9f),
                                        border = BorderStroke(1.5.dp, GoldPrimary),
                                        modifier = Modifier.size(28.dp)
                                    ) {
                                        Box(contentAlignment = Alignment.Center) {
                                            Icon(Icons.Rounded.Lock, contentDescription = "Locked", tint = GoldBright, modifier = Modifier.size(15.dp))
                                        }
                                    }
                                } else if (isStationCompleted) {
                                    Box(
                                        modifier = Modifier
                                            .align(Alignment.TopEnd)
                                            .offset(x = (-2).dp, y = (-2).dp)
                                            .size(20.dp)
                                            .clip(CircleShape)
                                            .background(GoldPrimary),
                                        contentAlignment = Alignment.Center
                                    ) {
                                        Icon(Icons.Rounded.CheckCircle, contentDescription = "Done", tint = NavyDeep, modifier = Modifier.size(14.dp))
                                    }
                                }
                            }
                            Surface(
                                shape = RoundedCornerShape(8.dp),
                                color = if (stationUnlocked) NavyDeep.copy(alpha = 0.88f) else NavyDeep.copy(alpha = 0.72f),
                                border = BorderStroke(1.dp, if (isStationCompleted) GoldBright else GoldPrimary.copy(alpha = 0.45f))
                            ) {
                                Text(
                                    text = station.labelAr,
                                    color = if (stationUnlocked) Color.White else Color.White.copy(alpha = 0.72f),
                                    fontSize = 10.sp,
                                    fontWeight = FontWeight.Bold,
                                    textAlign = TextAlign.Center,
                                    maxLines = 1,
                                    overflow = TextOverflow.Ellipsis,
                                    modifier = Modifier.padding(horizontal = 6.dp, vertical = 2.dp)
                                )
                            }
                        }
                    }

                    // 3. Original Full-Body Navy & Gold Mascot standing on the path
                    if (currentStage.code == mascotStageCode || !stageUnlocked.not()) {
                        val showHere = currentStage.code == mascotStageCode
                        if (showHere) {
                            val mx = (animatedMascotX * widthPx).roundToInt()
                            val my = (animatedMascotY * heightPx).roundToInt()
                            val mW = with(density) { 46.dp.toPx() }.roundToInt()
                            val mH = with(density) { 64.dp.toPx() }.roundToInt()
                            Canvas(
                                modifier = Modifier
                                    .offset { IntOffset(mx + (mW * 0.45f).roundToInt(), my - (mH * 0.65f).roundToInt()) }
                                    .size(width = 46.dp, height = 64.dp)
                            ) {
                                drawAcademyMascot(phase = walkPhase)
                            }
                        }
                    }
                }

                // Zoom Controls
                Column(
                    modifier = Modifier
                        .align(Alignment.BottomEnd)
                        .padding(14.dp),
                    verticalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    Surface(
                        shape = CircleShape,
                        color = NavyDeep.copy(alpha = 0.9f),
                        border = BorderStroke(1.dp, GoldPrimary),
                        modifier = Modifier
                            .size(40.dp)
                            .clickable { scale = (scale + 0.25f).coerceAtMost(2.2f) }
                    ) {
                        Box(contentAlignment = Alignment.Center) {
                            Icon(Icons.Rounded.ZoomIn, contentDescription = "Zoom In", tint = GoldBright, modifier = Modifier.size(20.dp))
                        }
                    }
                    Surface(
                        shape = CircleShape,
                        color = NavyDeep.copy(alpha = 0.9f),
                        border = BorderStroke(1.dp, GoldPrimary),
                        modifier = Modifier
                            .size(40.dp)
                            .clickable {
                                scale = (scale - 0.25f).coerceAtLeast(0.95f)
                                if (scale <= 1.01f) { offsetX = 0f; offsetY = 0f }
                            }
                    ) {
                        Box(contentAlignment = Alignment.Center) {
                            Icon(Icons.Rounded.ZoomOut, contentDescription = "Zoom Out", tint = GoldBright, modifier = Modifier.size(20.dp))
                        }
                    }
                }

                // Legend pill bottom-start
                Surface(
                    shape = RoundedCornerShape(14.dp),
                    color = NavyDeep.copy(alpha = 0.88f),
                    border = BorderStroke(1.dp, GoldPrimary.copy(alpha = 0.55f)),
                    modifier = Modifier
                        .align(Alignment.BottomStart)
                        .padding(14.dp)
                ) {
                    Row(
                        modifier = Modifier.padding(horizontal = 10.dp, vertical = 6.dp),
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(6.dp)
                    ) {
                        Icon(Icons.Rounded.AutoAwesome, contentDescription = null, tint = GoldBright, modifier = Modifier.size(15.dp))
                        Text(
                            text = if (stageUnlocked) "اضغط أي مبنى للبدء · اسحب وكبّر الخريطة" else "منطقة مقفلة — اضغط أي مبنى لعرض الشرط",
                            color = Color.White,
                            fontSize = 11.sp,
                            fontWeight = FontWeight.Medium
                        )
                    }
                }
            }
        }

        // Locked building inspection dialog
        lockedInspectInfo?.let { (title, req) ->
            AlertDialog(
                onDismissRequest = { lockedInspectInfo = null },
                containerColor = Color.White,
                icon = { Icon(Icons.Rounded.Lock, contentDescription = null, tint = GoldDark, modifier = Modifier.size(30.dp)) },
                title = { Text(title, color = NavyDeep, fontWeight = FontWeight.ExtraBold) },
                text = { Text(req, color = TextSecondary, style = MaterialTheme.typography.bodyMedium) },
                confirmButton = {
                    Button(
                        onClick = { lockedInspectInfo = null },
                        colors = ButtonDefaults.buttonColors(containerColor = NavyDeep, contentColor = GoldBright)
                    ) {
                        Text("حسناً")
                    }
                }
            )
        }

        // Golden Gate Opening Celebration Overlay (~2.5s, skippable)
        AnimatedVisibility(visible = showGateAnimFor != null) {
            val st = showGateAnimFor
            if (st != null) {
                Box(
                    modifier = Modifier
                        .fillMaxSize()
                        .background(NavyDeep.copy(alpha = 0.92f)),
                    contentAlignment = Alignment.Center
                ) {
                    Column(
                        horizontalAlignment = Alignment.CenterHorizontally,
                        verticalArrangement = Arrangement.spacedBy(16.dp),
                        modifier = Modifier.padding(24.dp)
                    ) {
                        Text(
                            text = "✨ فُتحت ${st.gateTitleAr}! ✨",
                            color = GoldBright,
                            style = MaterialTheme.typography.headlineMedium,
                            fontWeight = FontWeight.ExtraBold,
                            textAlign = TextAlign.Center
                        )
                        Canvas(modifier = Modifier.size(width = 240.dp, height = 180.dp)) {
                            val doorW = size.width * 0.36f
                            val doorH = size.height * 0.78f
                            val topY = size.height * 0.14f
                            val centerX = size.width / 2f
                            // Radiant golden light behind open gate
                            drawCircle(
                                brush = Brush.radialGradient(
                                    colors = listOf(GoldBright.copy(alpha = 0.85f * animGateOpen), Color.Transparent),
                                    center = Offset(centerX, topY + doorH / 2f),
                                    radius = size.width * 0.6f
                                )
                            )
                            // Arch frame
                            drawRoundRect(
                                color = GoldPrimary,
                                topLeft = Offset(centerX - doorW - 10f, topY - 12f),
                                size = Size(doorW * 2 + 20f, doorH + 18f),
                                cornerRadius = CornerRadius(24f, 24f),
                                style = Stroke(width = 10f)
                            )
                            // Left door swinging open
                            val openShift = doorW * 0.85f * animGateOpen
                            drawRect(
                                brush = Brush.horizontalGradient(listOf(GoldDark, GoldPrimary, GoldBright)),
                                topLeft = Offset(centerX - doorW - openShift, topY),
                                size = Size(doorW, doorH)
                            )
                            // Right door swinging open
                            drawRect(
                                brush = Brush.horizontalGradient(listOf(GoldBright, GoldPrimary, GoldDark)),
                                topLeft = Offset(centerX + openShift, topY),
                                size = Size(doorW, doorH)
                            )
                        }
                        Text(
                            text = "تم حفظ تقدمك وفتح بيئة تعليمية جديدة بالكامل.",
                            color = Color.White,
                            style = MaterialTheme.typography.bodyLarge,
                            textAlign = TextAlign.Center
                        )
                        OutlinedButton(
                            onClick = {
                                showGateAnimFor = null
                                onClearGateAnimation()
                            },
                            border = BorderStroke(1.dp, GoldBright),
                            shape = RoundedCornerShape(14.dp)
                        ) {
                            Icon(Icons.Rounded.PlayArrow, contentDescription = null, tint = GoldBright)
                            Spacer(Modifier.width(4.dp))
                            Text("تخطي الحركة والمتابعة", color = GoldBright, fontWeight = FontWeight.Bold)
                        }
                    }
                }
            }
        }
    }
}

private fun DrawScope.drawAcademyWorldBackground(
    stage: CefrWorldStage,
    gateOpenFraction: Float,
    starAlpha: Float
) {
    val w = size.width
    val h = size.height

    // Sky & atmospheric stars
    drawRect(brush = Brush.verticalGradient(listOf(stage.skyTop, stage.skyBottom)))
    val starPts = listOf(
        0.12f to 0.04f, 0.25f to 0.09f, 0.42f to 0.03f, 0.61f to 0.06f,
        0.78f to 0.04f, 0.89f to 0.08f, 0.19f to 0.13f, 0.82f to 0.14f
    )
    starPts.forEachIndexed { idx, (sx, sy) ->
        drawCircle(
            color = GoldBright.copy(alpha = if (idx % 2 == 0) starAlpha else 0.55f),
            radius = if (idx % 3 == 0) 4.5f else 3f,
            center = Offset(w * sx, h * sy)
        )
    }

    // Layered 3D hills / terrain valley
    val hillBack = Path().apply {
        moveTo(0f, h * 0.20f)
        quadraticTo(w * 0.25f, h * 0.09f, w * 0.50f, h * 0.16f)
        quadraticTo(w * 0.78f, h * 0.08f, w, h * 0.19f)
        lineTo(w, h)
        lineTo(0f, h)
        close()
    }
    drawPath(hillBack, color = stage.groundBottom.copy(alpha = 0.85f))

    val terrain = Path().apply {
        moveTo(0f, h * 0.23f)
        quadraticTo(w * 0.30f, h * 0.17f, w * 0.55f, h * 0.21f)
        quadraticTo(w * 0.82f, h * 0.15f, w, h * 0.22f)
        lineTo(w, h)
        lineTo(0f, h)
        close()
    }
    drawPath(terrain, brush = Brush.verticalGradient(listOf(stage.groundTop, stage.groundBottom), startY = h * 0.18f, endY = h))

    // Winding cobblestone & gold-trimmed learning path connecting all 8 stations
    val pts = stage.stations.map { Offset(it.normX * w, it.normY * h) }
    val path = Path().apply {
        moveTo(pts.first().x, h)
        lineTo(pts.first().x, pts.first().y)
        for (i in 0 until pts.lastIndex) {
            val p0 = pts[i]
            val p1 = pts[i + 1]
            val ctrlX = if (i % 2 == 0) (p0.x + p1.x) / 2f - w * 0.12f else (p0.x + p1.x) / 2f + w * 0.12f
            val ctrlY = (p0.y + p1.y) / 2f
            quadraticTo(ctrlX, ctrlY, p1.x, p1.y)
        }
    }
    // Path shadow / raised border
    drawPath(path, color = Color.Black.copy(alpha = 0.25f), style = Stroke(width = 48f, cap = StrokeCap.Round, join = StrokeJoin.Round))
    drawPath(path, color = GoldPrimary.copy(alpha = 0.55f), style = Stroke(width = 40f, cap = StrokeCap.Round, join = StrokeJoin.Round))
    drawPath(path, color = stage.pathColor, style = Stroke(width = 30f, cap = StrokeCap.Round, join = StrokeJoin.Round))

    // Lush 3D trees & shrubs framing the academy valley
    val trees = listOf(
        0.08f to 0.84f, 0.90f to 0.86f, 0.09f to 0.66f, 0.91f to 0.54f,
        0.11f to 0.43f, 0.89f to 0.34f, 0.12f to 0.23f, 0.86f to 0.20f,
        0.46f to 0.69f, 0.52f to 0.48f
    )
    trees.forEachIndexed { idx, (tx, ty) ->
        val cx = w * tx
        val cy = h * ty
        // Ground shadow
        drawOval(
            color = Color.Black.copy(alpha = 0.22f),
            topLeft = Offset(cx - 20f, cy + 8f),
            size = Size(40f, 12f)
        )
        // Trunk
        drawRect(color = Color(0xFF5A4030), topLeft = Offset(cx - 4f, cy - 6f), size = Size(8f, 18f))
        // Layered foliage
        drawCircle(color = stage.treeColorA, radius = 19f, center = Offset(cx, cy - 16f))
        drawCircle(color = stage.treeColorB, radius = 13f, center = Offset(cx - (if (idx % 2 == 0) 4f else -4f), cy - 22f))
    }

    // Distant Golden Gate glow at summit
    val summit = pts.last()
    drawCircle(
        brush = Brush.radialGradient(
            colors = listOf(GoldBright.copy(alpha = 0.32f + 0.38f * gateOpenFraction), Color.Transparent),
            center = Offset(summit.x, summit.y - 12f),
            radius = 96f
        )
    )
}

private fun DrawScope.drawIsometricBuilding(
    type: BuildingType,
    accent: Color,
    unlocked: Boolean,
    completed: Boolean
) {
    val w = size.width
    val h = size.height
    val cx = w / 2f
    val roofColor = if (unlocked) Color(type.roofColorHex) else Color(0xFF425066)
    val wallFront = if (unlocked) Color(0xFFF3EFE6) else Color(0xFFCBD2DD)
    val wallSide = if (unlocked) Color(0xFFD6CEC0) else Color(0xFFAAB4C4)
    val trim = if (completed) GoldBright else GoldPrimary

    // Ground contact shadow
    drawOval(
        color = Color.Black.copy(alpha = 0.30f),
        topLeft = Offset(cx - w * 0.34f, h * 0.72f),
        size = Size(w * 0.68f, h * 0.22f)
    )

    // Left / front wall face
    drawRect(color = wallFront, topLeft = Offset(cx - 26f, h * 0.36f), size = Size(28f, h * 0.44f))
    // Right / shaded side face (3D depth)
    drawRect(color = wallSide, topLeft = Offset(cx + 2f, h * 0.36f), size = Size(24f, h * 0.44f))

    // Glowing windows
    drawRect(color = if (unlocked) GoldBright.copy(alpha = 0.85f) else Color.Gray, topLeft = Offset(cx - 19f, h * 0.46f), size = Size(8f, 10f))
    drawRect(color = if (unlocked) TurquoiseAccent.copy(alpha = 0.85f) else Color.Gray, topLeft = Offset(cx + 9f, h * 0.46f), size = Size(8f, 10f))
    // Arched door
    drawRoundRect(
        color = NavyDeep,
        topLeft = Offset(cx - 8f, h * 0.56f),
        size = Size(14f, h * 0.24f),
        cornerRadius = CornerRadius(7f, 7f)
    )

    // Unique silhouette roof per building
    when (type) {
        BuildingType.GRAMMAR_TOWER -> {
            drawRect(color = wallFront, topLeft = Offset(cx - 14f, h * 0.16f), size = Size(28f, h * 0.22f))
            val spire = Path().apply {
                moveTo(cx, 0f)
                lineTo(cx - 20f, h * 0.20f)
                lineTo(cx + 20f, h * 0.20f)
                close()
            }
            drawPath(spire, color = roofColor)
            drawPath(spire, color = trim, style = Stroke(2f))
        }
        BuildingType.EXAM_CENTER -> {
            // Grand Golden Gate citadel arch
            drawRoundRect(
                color = GoldPrimary,
                topLeft = Offset(cx - 32f, h * 0.12f),
                size = Size(64f, h * 0.68f),
                cornerRadius = CornerRadius(24f, 24f),
                style = Stroke(width = 6f)
            )
            val dome = Path().apply {
                moveTo(cx - 30f, h * 0.36f)
                quadraticTo(cx, -4f, cx + 30f, h * 0.36f)
                close()
            }
            drawPath(dome, color = GoldPrimary)
            drawCircle(color = GoldBright, radius = 5f, center = Offset(cx, h * 0.08f))
        }
        BuildingType.VOCAB_GARDEN, BuildingType.REAL_LIFE_LAB -> {
            drawArc(
                color = roofColor,
                startAngle = 180f,
                sweepAngle = 180f,
                useCenter = true,
                topLeft = Offset(cx - 28f, h * 0.14f),
                size = Size(56f, h * 0.44f)
            )
            drawLine(color = trim, start = Offset(cx - 28f, h * 0.36f), end = Offset(cx + 28f, h * 0.36f), strokeWidth = 3f)
        }
        else -> {
            val roof = Path().apply {
                moveTo(cx, h * 0.12f)
                lineTo(cx - 33f, h * 0.38f)
                lineTo(cx + 33f, h * 0.38f)
                close()
            }
            drawPath(roof, color = roofColor)
            drawPath(roof, color = trim, style = Stroke(2f))
        }
    }
}

/**
 * Original Full-Body Hablamos Fácil Mascot — Navy Blue & Metallic Gold Scholar Explorer.
 * Zero resemblance to third-party copyrighted mascots.
 */
private fun DrawScope.drawAcademyMascot(phase: Float) {
    val cx = size.width / 2f
    val bob = sin(phase) * 2.5f
    val legSwing = sin(phase) * 3.5f

    // Shadow on ground
    drawOval(
        color = Color.Black.copy(alpha = 0.28f),
        topLeft = Offset(cx - 14f, size.height - 9f),
        size = Size(28f, 8f)
    )
    // Boots / Legs
    drawRoundRect(
        color = NavyDeep,
        topLeft = Offset(cx - 9f, size.height - 20f + legSwing * 0.5f),
        size = Size(7f, 15f),
        cornerRadius = CornerRadius(4f, 4f)
    )
    drawRoundRect(
        color = NavyDeep,
        topLeft = Offset(cx + 2f, size.height - 20f - legSwing * 0.5f),
        size = Size(7f, 15f),
        cornerRadius = CornerRadius(4f, 4f)
    )
    // Full Navy Coat with Gold Trim
    drawRoundRect(
        brush = Brush.verticalGradient(listOf(NavyMid, NavyDeep)),
        topLeft = Offset(cx - 13f, size.height - 42f + bob),
        size = Size(26f, 26f),
        cornerRadius = CornerRadius(9f, 9f)
    )
    drawLine(
        color = GoldBright,
        start = Offset(cx, size.height - 41f + bob),
        end = Offset(cx, size.height - 17f + bob),
        strokeWidth = 2.5f
    )
    // Scholar satchel & little gold book
    drawRoundRect(
        color = GoldPrimary,
        topLeft = Offset(cx + 10f, size.height - 34f + bob),
        size = Size(9f, 11f),
        cornerRadius = CornerRadius(2f, 2f)
    )
    // Head
    drawCircle(
        color = Color(0xFFF3C6A5),
        radius = 10.5f,
        center = Offset(cx, size.height - 50f + bob)
    )
    // Eyes
    drawCircle(color = NavyDeep, radius = 1.6f, center = Offset(cx - 3.5f, size.height - 50.5f + bob))
    drawCircle(color = NavyDeep, radius = 1.6f, center = Offset(cx + 3.5f, size.height - 50.5f + bob))
    // Smile
    drawArc(
        color = NavyDeep,
        startAngle = 15f,
        sweepAngle = 150f,
        useCenter = false,
        topLeft = Offset(cx - 3.5f, size.height - 48.5f + bob),
        size = Size(7f, 4.5f),
        style = Stroke(width = 1.5f)
    )
    // Navy & Gold Academy Cap
    val cap = Path().apply {
        moveTo(cx, size.height - 64f + bob)
        lineTo(cx - 14f, size.height - 58f + bob)
        lineTo(cx, size.height - 53f + bob)
        lineTo(cx + 14f, size.height - 58f + bob)
        close()
    }
    drawPath(cap, color = NavyDeep)
    drawPath(cap, color = GoldBright, style = Stroke(1.3f))
    // Gold Tassel
    drawLine(
        color = GoldBright,
        start = Offset(cx + 11f, size.height - 58f + bob),
        end = Offset(cx + 13f, size.height - 51f + bob),
        strokeWidth = 2f
    )
}
