import 'dart:async';

import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:flutter/gestures.dart';

class SmoothScroll extends StatelessWidget {
  final ScrollPhysics mobilePhysics;
  final int durationMS;
  final Function(BuildContext, ScrollController, ScrollPhysics) builder;
  final Function(bool innerBoxIsScrolled) onInnerBoxIsScrolledChanged;

  const SmoothScroll({
    super.key,
    this.mobilePhysics = _kMobilePhysics,
    this.durationMS = 150,
    required this.builder,
    required this.onInnerBoxIsScrolledChanged,
  });

  @override
  Widget build(BuildContext context) {
    return ChangeNotifierProvider<_ScrollState>(
      create: (context) =>
          _ScrollState(mobilePhysics, durationMS, onInnerBoxIsScrolledChanged),
      builder: (context, _) {
        final scrollState = context.read<_ScrollState>();
        final controller = scrollState.controller;
        final physics = context.select((_ScrollState s) => s.physics);
        return Listener(
          onPointerSignal: scrollState.handleDesktopScroll,
          onPointerDown: scrollState.handleTouchScroll,
          child: builder(context, controller, physics),
        );
      },
    );
  }
}

const _kMobilePhysics = BouncingScrollPhysics();
const _kDesktopPhysics = NeverScrollableScrollPhysics();

class _ScrollState with ChangeNotifier {
  final ScrollController controller = ScrollController();
  ScrollPhysics physics = _kDesktopPhysics;
  double prevDY = 0;
  double futurePosition = 0;
  bool syncWithControllerPosition = true;
  Timer? timer;

  final ScrollPhysics mobilePhysics;
  final int durationMS;
  final Function(bool innerBoxIsScrolled) onInnerBoxIsScrolledChanged;

  _ScrollState(
      this.mobilePhysics, this.durationMS, this.onInnerBoxIsScrolledChanged) {
    controller.addListener(() {
      onInnerBoxIsScrolledChanged(controller.position.pixels > 0);
    });
  }

  void handleDesktopScroll(PointerSignalEvent event) {
    // Ensure desktop physics is being used.
    if (physics == _kMobilePhysics) {
      physics = _kDesktopPhysics;
      notifyListeners();
      return;
    }
    if (event is PointerScrollEvent) {
      if (timer != null) {
        timer!.cancel();
      }

      if ((event.scrollDelta.dy - prevDY).abs() < 70) {
        final dy = event.scrollDelta.dy;
        if (syncWithControllerPosition) {
          futurePosition = controller.position.pixels + dy;
          syncWithControllerPosition = false;
        } else {
          futurePosition += dy;
        }
        futurePosition = clampDouble(
            futurePosition,
            controller.position.minScrollExtent,
            controller.position.maxScrollExtent);
        controller.jumpTo(futurePosition);
        prevDY = event.scrollDelta.dy;
      } else {
        final dy = event.scrollDelta.dy * 1.5;
        if (syncWithControllerPosition) {
          futurePosition = controller.position.pixels + dy;
          syncWithControllerPosition = false;
        } else {
          futurePosition += dy;
        }
        futurePosition = clampDouble(
            futurePosition,
            controller.position.minScrollExtent,
            controller.position.maxScrollExtent);
        controller.animateTo(
          futurePosition,
          duration: Duration(milliseconds: durationMS),
          curve: Curves.easeOutSine,
        );
        prevDY = 0;
      }

      timer = Timer(const Duration(milliseconds: 100), () {
        syncWithControllerPosition = true;
      });
    }
  }

  void handleTouchScroll(PointerDownEvent event) {
    if (physics == _kDesktopPhysics) {
      physics = mobilePhysics;
      notifyListeners();
    }
  }
}
