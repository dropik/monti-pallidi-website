import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:flutter/gestures.dart';

class SmoothScrol extends StatelessWidget {
  final ScrollPhysics mobilePhysics;
  final int durationMS;
  final Function(BuildContext, ScrollController, ScrollPhysics) builder;

  const SmoothScrol({
    super.key,
    this.mobilePhysics = _kMobilePhysics,
    this.durationMS = 150,
    required this.builder,
  });

  @override
  Widget build(BuildContext context) {
    return ChangeNotifierProvider<_ScrollState>(
      create: (context) => _ScrollState(mobilePhysics, durationMS),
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
  double futurePosition = 0;

  final ScrollPhysics mobilePhysics;
  final int durationMS;

  _ScrollState(this.mobilePhysics, this.durationMS);

  void handleDesktopScroll(PointerSignalEvent event) {
    // Ensure desktop physics is being used.
    if (physics == _kMobilePhysics) {
      physics = _kDesktopPhysics;
      notifyListeners();
      return;
    }
    if (event is PointerScrollEvent) {
      // Return if limit is reached in either direction.
      if (controller.position.atEdge) {
        final dy = event.scrollDelta.dy;
        // Return if bounds exceeded.
        if (controller.position.pixels == 0) {
          if (dy < 0) return;
        } else {
          if (dy > 0) return;
        }
      }
      futurePosition += event.scrollDelta.dy * 1.5;

      controller.animateTo(
        futurePosition,
        duration: Duration(milliseconds: durationMS),
        curve: Curves.easeOut,
      );
    }
  }

  void handleTouchScroll(PointerDownEvent event) {
    if (physics == _kDesktopPhysics) {
      physics = mobilePhysics;
      notifyListeners();
    }
  }
}
